import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import Inquiry from '../models/Inquiry.js';
import { sendInquiryEmailWithRetry } from './sendInquiryEmail.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const QUEUE_DIR = path.resolve(__dirname, '../data');
const QUEUE_FILE = path.join(QUEUE_DIR, 'pending-inquiries.ndjson');

const inFlightIds = new Set();
let queueLock = Promise.resolve();

function withQueueLock(task) {
  const nextTask = queueLock.then(task, task);
  queueLock = nextTask.catch(() => {});
  return nextTask;
}

async function readPendingEntries() {
  try {
    const raw = await fs.readFile(QUEUE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    console.warn('Could not read pending enquiry queue:', error.message);
    return [];
  }
}

async function writePendingEntries(entries) {
  if (!entries.length) {
    try {
      await fs.unlink(QUEUE_FILE);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.warn('Could not clean empty enquiry queue:', error.message);
      }
    }
    return;
  }

  await fs.mkdir(QUEUE_DIR, { recursive: true });
  await fs.writeFile(QUEUE_FILE, JSON.stringify(entries, null, 2), 'utf8');
}

async function upsertPendingEntry(entry) {
  return withQueueLock(async () => {
    const entries = await readPendingEntries();
    const index = entries.findIndex((item) => item.queueId === entry.queueId);
    if (index >= 0) {
      entries[index] = { ...entries[index], ...entry };
    } else {
      entries.push(entry);
    }
    await writePendingEntries(entries);
  });
}

async function removePendingEntry(queueId) {
  return withQueueLock(async () => {
    const entries = await readPendingEntries();
    const remaining = entries.filter((item) => item.queueId !== queueId);
    if (remaining.length !== entries.length) {
      await writePendingEntries(remaining);
    }
  });
}

async function processQueuedInquiry({ queueId, payload, savedDocId }) {
  if (inFlightIds.has(queueId)) {
    return null;
  }

  inFlightIds.add(queueId);
  const startedAt = Date.now();
  console.log(`[Inquiry Email] Dispatching enquiry ${queueId} in background...`);

  try {
    const result = await sendInquiryEmailWithRetry(payload);

    if (savedDocId && mongoose.connection.readyState === 1) {
      await Inquiry.findByIdAndUpdate(savedDocId, {
        emailStatus: result.status,
        emailError: result.sent ? '' : result.reason || '',
      }).catch((dbError) => {
        console.warn('Could not update Inquiry email status:', dbError.message);
      });
    }

    if (result.sent) {
      if (!savedDocId) {
        await removePendingEntry(queueId);
      }
      console.log(
        `[Inquiry Email] Delivered via ${result.provider} to ${result.recipient} in ${Date.now() - startedAt}ms`
      );
    } else {
      if (!savedDocId) {
        await upsertPendingEntry({
          queueId,
          payload,
          status: result.status,
          lastError: result.reason || 'Delivery failed',
          lastTriedAt: new Date().toISOString(),
        });
      }
      console.warn(
        `[Inquiry Email] Delivery ${result.status} (${result.provider}): ${result.reason}`
      );
    }

    return result;
  } catch (error) {
    console.error('[Inquiry Email] Unexpected delivery error:', error.message);
    return {
      sent: false,
      status: 'failed',
      provider: 'unknown',
      reason: error.message,
    };
  } finally {
    inFlightIds.delete(queueId);
  }
}

/**
 * Persists a fallback copy when MongoDB is unavailable and dispatches the
 * enquiry email in the background with retries so the HTTP response stays fast.
 */
export async function enqueueInquiryEmail({ payload, savedDocId = null }) {
  const queueId = savedDocId ? String(savedDocId) : crypto.randomUUID();

  if (!savedDocId) {
    await upsertPendingEntry({
      queueId,
      payload,
      status: 'queued',
      createdAt: new Date().toISOString(),
    });
  }

  const deliveryPromise = processQueuedInquiry({
    queueId,
    payload,
    savedDocId,
  }).catch((error) => {
    console.error('[Inquiry Email] Queue worker error:', error.message);
    return {
      sent: false,
      status: 'failed',
      provider: 'unknown',
      reason: error.message,
    };
  });

  return { queueId, deliveryPromise };
}

/**
 * Re-attempts any locally spooled enquiries after a server restart.
 */
export async function flushPendingInquiries() {
  const entries = await withQueueLock(() => readPendingEntries());
  if (!entries.length) {
    return;
  }

  console.log(
    `[Inquiry Email] Resuming ${entries.length} pending enquiry email(s) from queue...`
  );

  for (const entry of entries) {
    processQueuedInquiry({
      queueId: entry.queueId,
      payload: entry.payload,
      savedDocId: null,
    }).catch((error) => {
      console.error('[Inquiry Email] Flush error:', error.message);
    });
  }
}
