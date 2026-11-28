import express from 'express';
import { createStudent, deleteStudent, getStudents, updateStudent } from '../controllers/studentController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';
import { teacherBatchScopeMiddleware } from '../middleware/teacherBatchScopeMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', permissionMiddleware('resource.students'), teacherBatchScopeMiddleware, getStudents);
router.post('/', permissionMiddleware('resource.students'), teacherBatchScopeMiddleware, createStudent);
router.put('/:id', permissionMiddleware('resource.students'), teacherBatchScopeMiddleware, updateStudent);
router.delete('/:id', permissionMiddleware('resource.students'), teacherBatchScopeMiddleware, deleteStudent);

export default router;
