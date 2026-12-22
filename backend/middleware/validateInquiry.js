import { body, validationResult } from 'express-validator';

export const inquiryValidationRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Your name is required.')
    .isLength({ max: 100 })
    .withMessage('Name must be under 100 characters.'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone or WhatsApp number is required.')
    .isLength({ min: 7, max: 25 })
    .withMessage('Please enter a valid phone or WhatsApp number.'),
  body('email')
    .optional({ values: 'falsy' })
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('businessName')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('Business name must be under 150 characters.'),
  body('service')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 120 }),
  body('message')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Message must be under 2000 characters.'),
  body('source').optional({ values: 'falsy' }).trim().isLength({ max: 60 }),
];

export function handleInquiryValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0]?.msg || 'Invalid enquiry details.';
    return res.status(400).json({
      success: false,
      message: firstError,
      errors: errors.array(),
    });
  }
  return next();
}
