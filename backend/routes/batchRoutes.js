import express from 'express';
import { createManagedBatch, deleteBatch, getAllBatches, updateBatch } from '../controllers/courseController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';

const router = express.Router();

router.use(authMiddleware, permissionMiddleware('resource.courses'));
router.get('/', getAllBatches);
router.post('/', createManagedBatch);
router.put('/:id', updateBatch);
router.delete('/:id', deleteBatch);

export default router;
