const multer = require('multer');
const { uploadToCloudinary } = require('../config/cloudinary');

// Use memory storage — files go to buffer, then to Cloudinary
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type: ${file.mimetype}. Only JPEG, PNG, WebP, AVIF, and GIF allowed.`), false);
  }
};

// Single image upload
const uploadSingle = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).single('image');

// Multiple images upload (max 5)
const uploadMultiple = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
}).array('images', 5);

/**
 * Middleware: Upload single image to Cloudinary
 * Attaches result to req.cloudinaryResult
 */
const handleSingleUpload = (folder) => {
  return async (req, res, next) => {
    uploadSingle(req, res, async (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          return res.status(400).json({ success: false, message: `Upload error: ${err.message}` });
        }
        return res.status(400).json({ success: false, message: err.message });
      }

      if (!req.file) {
        return next(); // No file uploaded, continue
      }

      try {
        const result = await uploadToCloudinary(req.file.buffer, `anandvan/${folder}`);
        req.cloudinaryResult = result;
        next();
      } catch (uploadErr) {
        return res.status(500).json({ success: false, message: 'Image upload failed.' });
      }
    });
  };
};

/**
 * Middleware: Upload multiple images to Cloudinary
 * Attaches results array to req.cloudinaryResults
 */
const handleMultipleUpload = (folder) => {
  return async (req, res, next) => {
    uploadMultiple(req, res, async (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          return res.status(400).json({ success: false, message: `Upload error: ${err.message}` });
        }
        return res.status(400).json({ success: false, message: err.message });
      }

      if (!req.files || req.files.length === 0) {
        req.cloudinaryResults = [];
        return next();
      }

      try {
        const uploadPromises = req.files.map((file) =>
          uploadToCloudinary(file.buffer, `anandvan/${folder}`)
        );
        req.cloudinaryResults = await Promise.all(uploadPromises);
        next();
      } catch (uploadErr) {
        return res.status(500).json({ success: false, message: 'Image upload failed.' });
      }
    });
  };
};

module.exports = { handleSingleUpload, handleMultipleUpload };
