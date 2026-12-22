import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: 100,
    },
    businessName: {
      type: String,
      trim: true,
      default: '',
      maxlength: 150,
    },
    phone: {
      type: String,
      required: [true, 'Phone or WhatsApp number is required'],
      trim: true,
      maxlength: 25,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
      maxlength: 150,
    },
    service: {
      type: String,
      trim: true,
      default: 'General Consultation',
      maxlength: 120,
    },
    message: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },
    source: {
      type: String,
      trim: true,
      default: 'website-contact-form',
      maxlength: 60,
    },
    emailStatus: {
      type: String,
      enum: ['queued', 'sent', 'pending-activation', 'pending-config', 'failed'],
      default: 'queued',
    },
    emailError: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Inquiry = mongoose.model('Inquiry', inquirySchema);

export default Inquiry;
