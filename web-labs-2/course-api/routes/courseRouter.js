const express = require('express');
const Course = require('../models/Course');

const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const { title, description, instructor, price, category, enrolledStudents } = req.body;
    
    const newCourse = new Course({
      title,
      description,
      instructor,
      price,
      category,
      enrolledStudents: enrolledStudents || 0
    });
    
    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.status(200).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const { title, description, instructor, price, category, enrolledStudents } = req.body;
    
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { title, description, instructor, price, category, enrolledStudents },
      { new: true, runValidators: true }
    );
    
    if (!updatedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.status(200).json(updatedCourse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const deletedCourse = await Course.findByIdAndDelete(req.params.id);
    
    if (!deletedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.status(200).json({ message: 'Course deleted successfully', course: deletedCourse });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
