const Joi = require('joi');
const { PRODUCT_CATEGORIES } = require('../models/Product');

/**
 * Validation schemas for request bodies.
 * Use with: const { error } = schema.validate(req.body);
 */

const donationSchema = Joi.object({
  amount: Joi.number().min(1).max(10000000).required().messages({
    'number.base': 'Donation amount must be a number',
    'number.min': 'Donation amount must be at least ₹1',
    'any.required': 'Donation amount is required',
  }),
  cause: Joi.string().valid('Healthcare', 'Education', 'General', 'Any').default('Any'),
  frequency: Joi.string().valid('one-time', 'monthly').default('one-time'),
  name: Joi.string().trim().max(100).allow(''),
  email: Joi.string().trim().email().allow(''),
  isPublic: Joi.boolean().default(true),
  message: Joi.string().trim().max(500).allow(''),
  earmarkedResident: Joi.string().hex().length(24).allow(null, ''),
});

const orderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        product: Joi.string().hex().length(24).required().messages({
          'string.hex': 'Invalid product ID',
          'string.length': 'Invalid product ID',
          'any.required': 'Product ID is required',
        }),
        quantity: Joi.number().integer().min(1).max(50).required(),
      })
    )
    .min(1)
    .required(),
  address: Joi.object({
    fullName: Joi.string().trim().min(2).max(120).required(),
    line1: Joi.string().trim().min(5).max(300).required(),
    line2: Joi.string().trim().max(200).allow(''),
    city: Joi.string().trim().min(2).max(100).required(),
    state: Joi.string().trim().min(2).max(100).required(),
    pincode: Joi.string().trim().pattern(/^\d{6}$/).required().messages({
      'string.pattern.base': 'Pincode must be a 6-digit number',
    }),
    phone: Joi.string().trim().pattern(/^\d{10}$/).required().messages({
      'string.pattern.base': 'Phone must be a 10-digit number',
    }),
  }).required(),
  roundUpDonation: Joi.number().min(0).max(10000).default(0),
});

const stringArrayOrJson = Joi.alternatives().try(
  Joi.array().items(Joi.string().trim().max(60)),
  Joi.string().custom((value, helpers) => {
    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== 'string')) {
        return helpers.error('any.invalid');
      }
      return parsed;
    } catch {
      return helpers.error('any.invalid');
    }
  }, 'JSON string array')
);

const productSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).required(),
  description: Joi.string().trim().max(2000).allow(''),
  price: Joi.number().min(0).required(),
  category: Joi.string().valid(...PRODUCT_CATEGORIES).required(),
  fabric: Joi.string().trim().max(100).allow(''),
  colors: stringArrayOrJson.default([]),
  sizes: stringArrayOrJson.default([]),
  madeBy: Joi.string().hex().length(24).required(),
  stock: Joi.number().integer().min(0).default(1),
  featured: Joi.boolean().default(false),
});

const productUpdateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200),
  description: Joi.string().trim().max(2000).allow(''),
  price: Joi.number().min(0),
  category: Joi.string().valid(...PRODUCT_CATEGORIES),
  fabric: Joi.string().trim().max(100).allow(''),
  colors: stringArrayOrJson,
  sizes: stringArrayOrJson,
  madeBy: Joi.string().hex().length(24),
  stock: Joi.number().integer().min(0),
  featured: Joi.boolean(),
}).min(1);

const residentSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).required(),
  age: Joi.number().integer().min(1).max(150).required(),
  condition: Joi.string().trim().max(300).required(),
  yearsAtAnandVan: Joi.number().integer().min(0).default(0),
  craftSpecialty: Joi.string().trim().max(200).required(),
  bio: Joi.string().trim().max(5000).allow(''),
  featured: Joi.boolean().default(false),
});

const residentUpdateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200),
  age: Joi.number().integer().min(1).max(150),
  condition: Joi.string().trim().max(300),
  yearsAtAnandVan: Joi.number().integer().min(0),
  craftSpecialty: Joi.string().trim().max(200),
  bio: Joi.string().trim().max(5000).allow(''),
  featured: Joi.boolean(),
}).min(1);

// Phone stored as 10 digits (without country code). Frontend handles +91 display.
const profileUpdateSchema = Joi.object({
  phone: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .allow('')
    .messages({
      'string.pattern.base':
        'Phone must be a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9',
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
  productUpdateSchema,
  residentSchema,
  residentUpdateSchema,
  profileUpdateSchema,
  validate,
};
