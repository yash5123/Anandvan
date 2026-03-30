const express = require('express');
const Village = require('../models/Village');

const router = express.Router();

// GET /api/village/:name
router.get('/:name', async (req, res, next) => {
  try {
    const village = await Village.findOne({ name: req.params.name });
    
    if (!village) {
      return res.status(404).json({
        success: false,
        message: 'Village data not found.'
      });
    }

    res.json({
      success: true,
      data: village
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/village - get first village, typically Anandvan
router.get('/', async (req, res, next) => {
  try {
    const village = await Village.findOne({});
    
    if (!village) {
      return res.status(404).json({
        success: false,
        message: 'No village data available.'
      });
    }

    res.json({
      success: true,
      data: village
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
