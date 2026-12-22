import mongoose from 'mongoose';
import Inquiry from '../models/Inquiry.js';
import { enqueueInquiryEmail } from '../utils/inquiryQueue.js';
import { getMailProviderMode } from '../utils/sendInquiryEmail.js';

const FAST_SMTP_WAIT_MS = 3500;

function raceWithTimeout(promise, ms) {
  let timeoutId;
  const timeoutPromise = new Promise((resolve) => {
    timeoutId = setTimeout(() => resolve({ timedOut: true }), ms);
  });

  return Promise.race([
    promise.then((result) => ({ timedOut: false, result })),
    timeoutPromise,
  ]).finally(() => clearTimeout(timeoutId));
}

export async function createInquiry(req, res, next) {
  try {
    const payload = {
      name: req.body.name,
      businessName: req.body.businessName || '',
      phone: req.body.phone,
      email: req.body.email || '',
      service: req.body.service || 'General Consultation',
      message: req.body.message || '',
      source: req.body.source || 'website-contact-form',
      createdAt: new Date(),
    };

    const isDbReady = mongoose.connection.readyState === 1;
    let savedDoc = null;

    if (isDbReady) {
      savedDoc = await Inquiry.create({
        ...payload,
        emailStatus: 'queued',
      });
    }

    const { deliveryPromise } = await enqueueInquiryEmail({
      payload: savedDoc ? savedDoc.toObject() : payload,
      savedDocId: savedDoc?._id || null,
    });

    const providerMode = getMailProviderMode();

    // FormSubmit's free relay takes 20-60s, so reply immediately while background
    // delivery completes with automatic retries.
    if (providerMode === 'formsubmit') {
      return res.status(202).json({
        success: true,
        message:
          'Thank you! Your enquiry has been submitted and is being emailed to our team right now.',
        data: {
          id: savedDoc?._id || null,
          savedToDb: Boolean(savedDoc),
          emailStatus: 'queued',
          provider: 'formsubmit',
        },
      });
    }

    // With direct Nodemailer SMTP configured, wait briefly for instant confirmation.
    const outcome = await raceWithTimeout(deliveryPromise, FAST_SMTP_WAIT_MS);

    if (outcome.timedOut) {
      return res.status(202).json({
        success: true,
        message:
          'Thank you! Your enquiry has been received and is being emailed to our team right now.',
        data: {
          id: savedDoc?._id || null,
          savedToDb: Boolean(savedDoc),
          emailStatus: 'queued',
          provider: 'nodemailer',
        },
      });
    }

    const emailResult = outcome.result;

    if (!emailResult.sent && !savedDoc) {
      return res.status(503).json({
        success: false,
        message:
          emailResult.reason ||
          'Could not deliver enquiry email right now. Please try again shortly.',
        data: {
          savedToDb: false,
          emailStatus: emailResult.status,
        },
      });
    }

    return res.status(201).json({
      success: true,
      message: emailResult.sent
        ? 'Thank you! Your enquiry has been submitted and sent to our team.'
        : 'Your enquiry was saved to the database, though email delivery failed—check SMTP settings in backend/.env.',
      data: {
        id: savedDoc?._id || null,
        savedToDb: Boolean(savedDoc),
        emailStatus: emailResult.status,
        provider: emailResult.provider || 'nodemailer',
      },
    });
  } catch (error) {
    return next(error);
  }
}
