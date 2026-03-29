const slugifyLib = require('slugify');

/**
 * Generate a URL-safe slug from a string.
 * @param {string} text - Text to slugify
 * @returns {string} URL-safe slug
 */
const createSlug = (text) => {
  return slugifyLib(text, {
    lower: true,
    strict: true,
    trim: true,
  });
};

/**
 * Generate a unique slug by checking against a Mongoose model.
 * Appends a short hash if a duplicate is found.
 * @param {string} text - Text to slugify
 * @param {import('mongoose').Model} Model - Mongoose model to check against
 * @param {string} [excludeId] - ObjectId to exclude (for updates)
 * @returns {Promise<string>} Unique slug
 */
const createUniqueSlug = async (text, Model, excludeId = null) => {
  let slug = createSlug(text);
  const query = { slug };
  if (excludeId) query._id = { $ne: excludeId };

  const existing = await Model.findOne(query);
  if (existing) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }
  return slug;
};

module.exports = { createSlug, createUniqueSlug };
