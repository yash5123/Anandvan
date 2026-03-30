const Joi = require('joi');

/**
 * Validation schemas for request bodies.
 * Use with: const { error } = schema.validate(req.body);
 */

const donationSchema = Joi.object({
  amount: Joi.number().min(1).required().messages({
    'number.min': 'Donation amount must be at least ₹1',
    'any.required': 'Donation amount is required',
  }),
  cause: Joi.string().valid('Healthcare', 'Education', 'General', 'Any').default('Any'),
  frequency: Joi.string().valid('one-time', 'monthly').default('one-time'),
  name: Joi.string().max(100).allow(''),
  email: Joi.string().email().allow(''),
  isPublic: Joi.boolean().default(false),
  message: Joi.string().max(500).allow(''),
  earmarkedResident: Joi.string().hex().length(24).allow(null, ''),
});

const orderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        product: Joi.string().hex().length(24).required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .required(),
  address: Joi.object({
    fullName: Joi.string().required(),
    line1: Joi.string().required(),
    line2: Joi.string().allow(''),
    city: Joi.string().required(),
    state: Joi.string().required(),
    pincode: Joi.string().pattern(/^\d{6}$/).required().messages({
      'string.pattern.base': 'Pincode must be a 6-digit number',
    }),
    phone: Joi.string().pattern(/^\d{10}$/).required().messages({
      'string.pattern.base': 'Phone must be a 10-digit number',
    }),
  }).required(),
  roundUpDonation: Joi.number().min(0).default(0),
});

const productSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  description: Joi.string().max(2000).allow(''),
  price: Joi.number().min(0).required(),
  category: Joi.string()
    .valid('Sarees', 'Kurtas & Kurtis', 'Shawls & Dupattas', "Kids' Wear", 'Accessories')
    .required(),
  fabric: Joi.string().max(100).allow(''),
  colors: Joi.array().items(Joi.string()).default([]),
  sizes: Joi.array().items(Joi.string()).default([]),
  madeBy: Joi.string().hex().length(24).required(),
  stock: Joi.number().integer().min(0).default(1),
  featured: Joi.boolean().default(false),
});

const residentSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  age: Joi.number().integer().min(1).max(150).required(),
  condition: Joi.string().max(300).required(),
  yearsAtAnandVan: Joi.number().integer().min(0).default(0),
  craftSpecialty: Joi.string().max(200).required(),
  bio: Joi.string().max(5000).allow(''),
  featured: Joi.boolean().default(false),
});

// Accepts: +91XXXXXXXXXX (stored with +91 prefix) or empty string to clear
const profileUpdateSchema = Joi.object({
  phone: Joi.string()
    .pattern(/^\+91[6-9]\d{9}$/)
    .allow('')
    .messages({
      'string.pattern.base':
        'Phone must be a valid Indian number: +91 followed by 10 digits starting with 6-9 (e.g. +91 9876543210)',
    }),
  city: Joi.string().max(100).allow(''),
});

/**
 * Validate request body against a Joi schema
 * @param {Joi.ObjectSchema} schema
 * @returns Express middleware
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return res.status(400).json({ success: false, message: 'Validation error', errors: messages });
    }
    req.validatedBody = value;
    next();
  };
};

module.exports = {
  donationSchema,
  orderSchema,
  productSchema,
  residentSchema,
  profileUpdateSchema,
  validate,
};
