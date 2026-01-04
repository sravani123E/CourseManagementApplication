const express = require('express');
const { body, param } = require('express-validator');
const auth = require('../middleware/auth');
const controller = require('../controllers/coursesController');

const router = express.Router();

// collection
router.post('/courses', auth, [
  body('name').trim().notEmpty().withMessage('Course name required'),
  body('instructor').trim().notEmpty().withMessage('Instructor required')
], controller.createCourse);

router.get('/courses', controller.getAllCourses);

// single entity use singular path
router.get('/course/:id', [param('id').isInt().withMessage('Valid id required')], controller.getCourseById);
router.put('/course/:id', auth, [param('id').isInt(), body('name').optional().notEmpty(), body('instructor').optional().notEmpty()], controller.updateCourse);
router.delete('/course/:id', auth, [param('id').isInt()], controller.deleteCourse);

module.exports = router;