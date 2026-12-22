import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIstTimestamp(dateInput) {
  const date = dateInput ? new Date(dateInput) : new Date();
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

function sanitizePhoneDigits(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildInquiryEmailContent(inquiry) {
  const serviceName = inquiry.service?.trim() || 'General Consultation';
  const businessName = inquiry.businessName?.trim() || 'Not specified';
  const clientEmail = inquiry.email?.trim() || '';
  const messageText =
    inquiry.message?.trim() || 'No additional project details provided.';
  const submittedAt = formatIstTimestamp(inquiry.createdAt);
  const waDigits = sanitizePhoneDigits(inquiry.phone);
  const whatsappLink = waDigits ? `https://wa.me/${waDigits}` : '';

  const subject = `New Client Enquiry: ${serviceName} — ${inquiry.name} | Prayagraj E-Marketing`;

  const text = [
    'PRAYAGRAJ E-MARKETING — NEW CLIENT ENQUIRY',
    '================================================',
    `Submitted At : ${submittedAt} (IST)`,
    `Client Name  : ${inquiry.name}`,
    `Business     : ${businessName}`,
    `Phone        : ${inquiry.phone}`,
    `Email        : ${clientEmail || 'Not provided'}`,
    `Service      : ${serviceName}`,
    `Source       : ${inquiry.source || 'website-contact-form'}`,
    '',
    'Project Message:',
    messageText,
    '================================================',
  ].join('\n');

  const html = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#202124;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 12px 30px rgba(15,23,42,0.06);">
      <tr>
        <td style="padding:28px 32px;background:linear-gradient(135deg,#155BB5 0%,#287CE0 55%,#7652E8 100%);color:#FFFFFF;">
          <p style="margin:0 0 6px 0;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;opacity:0.9;">
            Prayagraj E-Marketing • Lead Notification
          </p>
          <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">
            New Client Enquiry Received
          </h1>
          <p style="margin:8px 0 0 0;font-size:13px;color:rgba(255,255,255,0.88);">
            Submitted on ${escapeHtml(submittedAt)} (IST)
          </p>
        </td>
      </tr>

      <tr>
        <td style="padding:28px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;width:36%;font-size:13px;font-weight:600;color:#64748B;">Client Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:15px;font-weight:600;color:#202124;">${escapeHtml(inquiry.name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:13px;font-weight:600;color:#64748B;">Business / Brand</td>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:14px;color:#202124;">${escapeHtml(businessName)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:13px;font-weight:600;color:#64748B;">Phone / WhatsApp</td>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:14px;font-weight:600;color:#155BB5;">
                <a href="tel:${escapeHtml(inquiry.phone)}" style="color:#155BB5;text-decoration:none;">${escapeHtml(inquiry.phone)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:13px;font-weight:600;color:#64748B;">Email Address</td>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:14px;color:#202124;">
                ${
                  clientEmail
                    ? `<a href="mailto:${escapeHtml(clientEmail)}" style="color:#287CE0;text-decoration:none;">${escapeHtml(clientEmail)}</a>`
                    : '<span style="color:#94A3B8;">Not provided</span>'
                }
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;font-size:13px;font-weight:600;color:#64748B;">Service / Package</td>
              <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;">
                <span style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:#EAF3FF;color:#155BB5;font-size:13px;font-weight:600;">
                  ${escapeHtml(serviceName)}
                </span>
              </td>
            </tr>
          </table>

          <div style="margin-top:22px;padding:18px 20px;border-radius:12px;background-color:#F8FAFC;border:1px solid #E2E8F0;">
            <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#64748B;">
              Project Goals / Message
            </p>
            <p style="margin:0;font-size:14px;line-height:1.65;color:#202124;white-space:pre-line;">${escapeHtml(messageText)}</p>
          </div>

          <div style="margin-top:24px;">
            <a href="tel:${escapeHtml(inquiry.phone)}" style="display:inline-block;padding:11px 20px;border-radius:10px;background-color:#287CE0;color:#FFFFFF;font-size:14px;font-weight:600;text-decoration:none;margin-right:8px;">
              Call Client
            </a>
            ${
              whatsappLink
                ? `<a href="${escapeHtml(whatsappLink)}" style="display:inline-block;padding:11px 20px;border-radius:10px;background-color:#10B981;color:#FFFFFF;font-size:14px;font-weight:600;text-decoration:none;margin-right:8px;">Chat on WhatsApp</a>`
                : ''
            }
            ${
              clientEmail
                ? `<a href="mailto:${escapeHtml(clientEmail)}" style="display:inline-block;padding:11px 20px;border-radius:10px;background-color:#F1F5F9;color:#202124;font-size:14px;font-weight:600;text-decoration:none;">Reply via Email</a>`
                : ''
            }
          </div>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 32px;background-color:#F8FAFC;border-top:1px solid #EEEEEE;font-size:12px;color:#64748B;">
          Sent automatically from the <strong>Prayagraj E-Marketing</strong> website enquiry form.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

function buildClientConfirmationEmail(inquiry) {
  const serviceName =
    inquiry.service?.trim() || 'your digital marketing enquiry';
  const subject = 'We received your enquiry | Prayagraj E-Marketing';
  const text = [
    `Hi ${inquiry.name},`,
    '',
    `Thank you for reaching out to Prayagraj E-Marketing regarding ${serviceName}.`,
    'Our team has received your enquiry and will connect with you shortly via phone, WhatsApp, or email.',
    '',
    'Best regards,',
    'Prayagraj E-Marketing Team',
    'Prayagraj, Uttar Pradesh',
  ].join('\n');

  const html = `
<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#202124;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
      <tr>
        <td style="padding:26px 30px;background:linear-gradient(135deg,#155BB5 0%,#287CE0 60%,#7652E8 100%);color:#FFFFFF;">
          <h1 style="margin:0;font-size:20px;font-weight:700;color:#FFFFFF;">Thank You for Contacting Prayagraj E-Marketing</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:26px 30px;font-size:15px;line-height:1.65;color:#202124;">
          <p style="margin:0 0 14px 0;">Hi <strong>${escapeHtml(inquiry.name)}</strong>,</p>
          <p style="margin:0 0 14px 0;">
            We have received your enquiry regarding <strong>${escapeHtml(serviceName)}</strong>. Our team will review your goals and reach out to you shortly.
          </p>
          <p style="margin:0;color:#64748B;font-size:13px;">
            Warm regards,<br />
            <strong style="color:#202124;">Prayagraj E-Marketing</strong><br />
            Prayagraj, Uttar Pradesh
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export function getMailProviderMode() {
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_PASS?.trim();
  return emailUser && emailPass ? 'nodemailer' : 'formsubmit';
}

async function sendViaFormSubmit(inquiry, receiverEmail) {
  const clientOrigin = (
    process.env.CLIENT_URL?.trim() || 'http://localhost:5173'
  ).replace(/\/$/, '');
  const serviceName = inquiry.service?.trim() || 'General Consultation';
  const submittedAt = formatIstTimestamp(inquiry.createdAt);

  const payload = {
    'Client Name': inquiry.name,
    'Business / Brand': inquiry.businessName?.trim() || 'Not specified',
    'Phone / WhatsApp': inquiry.phone,
    'Client Email': inquiry.email?.trim() || 'Not provided',
    'Service / Package': serviceName,
    'Submitted At (IST)': submittedAt,
    'Project Message':
      inquiry.message?.trim() || 'No additional project details provided.',
    _subject: `New Client Enquiry: ${serviceName} — ${inquiry.name} | Prayagraj E-Marketing`,
    _template: 'table',
  };

  if (inquiry.email?.trim()) {
    payload._replyto = inquiry.email.trim();
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 90000);

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(receiverEmail)}`,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Origin: clientOrigin,
          Referer: `${clientOrigin}/`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }
    );

    const data = await response.json().catch(() => ({}));
    const isSuccess = data.success === true || data.success === 'true';

    if (response.ok && isSuccess) {
      return {
        sent: true,
        status: 'sent',
        provider: 'formsubmit',
        recipient: receiverEmail,
      };
    }

    const msg = String(data.message || '');
    if (/activation/i.test(msg)) {
      return {
        sent: false,
        status: 'pending-activation',
        provider: 'formsubmit',
        reason: msg,
      };
    }

    return {
      sent: false,
      status: 'failed',
      provider: 'formsubmit',
      reason: msg || `FormSubmit returned HTTP ${response.status}`,
    };
  } catch (error) {
    const reason =
      error.name === 'AbortError'
        ? 'Mail gateway timed out after 90s'
        : error.message;
    return {
      sent: false,
      status: 'failed',
      provider: 'formsubmit',
      reason,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retries transient email delivery failures without retrying non-transient setup errors.
 */
export async function sendInquiryEmailWithRetry(
  inquiry,
  { maxAttempts = 3, baseDelayMs = 4000 } = {}
) {
  let lastResult = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    lastResult = await sendInquiryEmail(inquiry);
    if (
      lastResult.sent ||
      lastResult.status === 'pending-activation' ||
      lastResult.status === 'pending-config'
    ) {
      return lastResult;
    }

    console.warn(
      `[Inquiry Email] Attempt ${attempt}/${maxAttempts} failed (${lastResult.provider}): ${lastResult.reason}`
    );

    if (attempt < maxAttempts) {
      await waitMs(baseDelayMs * attempt);
    }
  }

  return lastResult;
}

/**
 * Sends a structured client enquiry notification email to ENQUIRY_RECEIVER_EMAIL.
 * Priority 1: Gmail/SMTP via Nodemailer when EMAIL_USER & EMAIL_PASS are set.
 * Priority 2: FormSubmit AJAX fallback when SMTP credentials are not configured.
 */
export async function sendInquiryEmail(inquiry) {
  const emailHost = process.env.EMAIL_HOST?.trim() || 'smtp.gmail.com';
  const emailPort = Number(process.env.EMAIL_PORT || 465);
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_PASS?.trim();
  const receiverEmail =
    process.env.ENQUIRY_RECEIVER_EMAIL?.trim() || 'ydevanshhh@gmail.com';

  if (!emailUser || !emailPass) {
    return sendViaFormSubmit(inquiry, receiverEmail);
  }

  const transporter = nodemailer.createTransport({
    host: emailHost,
    port: emailPort,
    secure: emailPort === 465,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  const { subject, text, html } = buildInquiryEmailContent(inquiry);

  try {
    const info = await transporter.sendMail({
      from: `"Prayagraj E-Marketing" <${emailUser}>`,
      to: receiverEmail,
      replyTo: inquiry.email?.trim() || undefined,
      subject,
      text,
      html,
    });

    if (inquiry.email?.trim()) {
      try {
        const ack = buildClientConfirmationEmail(inquiry);
        await transporter.sendMail({
          from: `"Prayagraj E-Marketing" <${emailUser}>`,
          to: inquiry.email.trim(),
          replyTo: receiverEmail,
          subject: ack.subject,
          text: ack.text,
          html: ack.html,
        });
      } catch (ackError) {
        console.warn('Client confirmation email skipped:', ackError.message);
      }
    }

    return {
      sent: true,
      status: 'sent',
      provider: 'nodemailer',
      messageId: info.messageId,
      recipient: receiverEmail,
    };
  } catch (error) {
    return {
      sent: false,
      status: 'failed',
      provider: 'nodemailer',
      reason: error.message,
    };
  }
}
