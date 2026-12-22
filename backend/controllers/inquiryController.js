import mongoose from 'mongoose';
import Inquiry from '../models/Inquiry.js';
import { sendInquiryEmail } from '../utils/sendInquiryEmail.js';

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
      savedDoc = await Inquiry.create(payload);
    }

    const emailResult = await sendInquiryEmail(savedDoc || payload);

    if (savedDoc) {
      savedDoc.emailStatus = emailResult.status;
      savedDoc.emailError = emailResult.sent ? '' : emailResult.reason || '';
      await savedDoc.save();
    }

    if (!emailResult.sent && !savedDoc) {
      const errorMsg =
        emailResult.status === 'pending-activation'
          ? 'One-time email activation required: please check ydevanshhh@gmail.com and click the "Activate Form" link from FormSubmit, then submit again.'
          : emailResult.reason ||
            'Could not deliver enquiry email right now. Please try again shortly.';

      return res.status(503).json({
        success: false,
        message: errorMsg,
        data: {
          savedToDb: false,
          emailStatus: emailResult.status,
        },
      });
    }

    let responseMessage =
      'Thank you! Your enquiry has been submitted and sent to our team.';
    if (emailResult.status === 'pending-activation') {
      responseMessage =
        'Your enquiry was saved. Please check ydevanshhh@gmail.com and click the one-time "Activate Form" link to receive future emails automatically.';
    } else if (emailResult.status === 'failed') {
      responseMessage =
        'Your enquiry was saved to the database, though email delivery failed—check SMTP settings in backend/.env.';
    }

    return res.status(201).json({
      success: true,
      message: responseMessage,
      data: {
        id: savedDoc?._id || null,
        savedToDb: Boolean(savedDoc),
        emailStatus: emailResult.status,
      },
    });
  } catch (error) {
    return next(error);
  }
}
