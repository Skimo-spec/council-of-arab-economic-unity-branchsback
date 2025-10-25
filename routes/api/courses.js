const express = require('express');
const router = express.Router();
const Course = require('../../models/course');

// Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.getAll();
    res.json(courses);
  } catch (error) {
    console.error('Error in courses API:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

module.exports = router;
