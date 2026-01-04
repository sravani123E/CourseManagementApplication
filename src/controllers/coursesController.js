const knex = require('../db/knex');
const { validationResult } = require('express-validator');

exports.createCourse = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, description, instructor } = req.body;
    const user_id = req.user.id;

    const [id] = await knex('courses').insert({ name, description, instructor, user_id });
    const course = await knex('courses').where({ id }).first();
    res.status(201).json({ course });
  } catch (err) {
    next(err);
  }
};

exports.getAllCourses = async (req, res, next) => {
  try {
    const courses = await knex('courses').select('*');
    res.json({ courses });
  } catch (err) {
    next(err);
  }
};

exports.getCourseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const course = await knex('courses').where({ id }).first();
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json({ course });
  } catch (err) {
    next(err);
  }
};

exports.updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const course = await knex('courses').where({ id }).first();
    if (!course) return res.status(404).json({ error: 'Course not found' });

    // optional: only owner can edit
    if (course.user_id !== user_id) return res.status(403).json({ error: 'Not authorized to edit this course' });

    const updates = {};
    ['name', 'description', 'instructor'].forEach(k => {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    });

    await knex('courses').where({ id }).update(updates);
    const updated = await knex('courses').where({ id }).first();
    res.json({ course: updated });
  } catch (err) {
    next(err);
  }
};

exports.deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const course = await knex('courses').where({ id }).first();
    if (!course) return res.status(404).json({ error: 'Course not found' });
    if (course.user_id !== user_id) return res.status(403).json({ error: 'Not authorized to delete this course' });

    await knex('courses').where({ id }).del();
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};