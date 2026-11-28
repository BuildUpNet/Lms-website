import express from 'express';
import { getCourses, getCourseBatches, createBatch, createCourse, updateCourse, deleteCourse } from '../controllers/courseController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';

const router = express.Router();

// Public route — no auth needed
router.get('/public', getCourses);

// Protected routes — controlled by role permissions
router.use(authMiddleware);

router.get('/', permissionMiddleware('resource.courses'), getCourses);
router.get('/:id/batches', permissionMiddleware('resource.courses'), getCourseBatches);
router.post('/:id/batches', permissionMiddleware('resource.courses'), createBatch);
router.post('/', permissionMiddleware('resource.courses'), createCourse);
router.put('/:id', permissionMiddleware('resource.courses'), updateCourse);
router.delete('/:id', permissionMiddleware('resource.courses'), deleteCourse);

export default router;
