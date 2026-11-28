import express from 'express';
import { getStaff, createStaff, updateStaff, deleteStaff } from '../controllers/staffController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', permissionMiddleware('resource.staff'), getStaff);
router.post('/', permissionMiddleware('resource.staff'), createStaff);
router.put('/:id', permissionMiddleware('resource.staff'), updateStaff);
router.delete('/:id', permissionMiddleware('resource.staff'), deleteStaff);

export default router;
