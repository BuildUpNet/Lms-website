import express from 'express';
import { getProfile, getCourses } from '../controllers/studentPortalController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';

const router = express.Router();

router.use(authMiddleware, roleMiddleware('student', 'admin'));

router.get('/profile', permissionMiddleware('student.profile'), getProfile);
router.get('/courses', permissionMiddleware('student.courses'), getCourses);

export default router;
