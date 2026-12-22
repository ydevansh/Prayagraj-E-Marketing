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

    let responseMessage =
      'Thank you! Your enquiry has been submitted and sent to our team.';
    if (emailResult.status === 'pending-config') {
      responseMessage =
        'Your enquiry was saved. Add EMAIL_USER and EMAIL_PASS (Gmail App Password) in backend/.env to enable instant email delivery.';
    } else if (emailResult.status === 'failed') {
      responseMessage =
        'Your enquiry was saved, though email delivery failed—please verify SMTP credentials in backend/.env.';
    }

    return res.status(201).json({
      success: true,
      message: responseMessage,
      data: {
        id: savedDoc?._id || null,
        emailStatus: emailResult.status,
      },
    });
  } catch (error) {
    return next(error);
  }
}
