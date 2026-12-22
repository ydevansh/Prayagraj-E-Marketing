import { Router } from 'express';
import { createInquiry } from '../controllers/inquiryController.js';
import {
  handleInquiryValidation,
  inquiryValidationRules,
} from '../middleware/validateInquiry.js';

const router = Router();

router.post('/', inquiryValidationRules, handleInquiryValidation, createInquiry);

export default router;
