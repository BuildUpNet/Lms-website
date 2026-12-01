import express from 'express';
import multer from 'multer';
import { createStudent, deleteStudent, getStudents, updateStudent } from '../controllers/studentController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';
import { teacherBatchScopeMiddleware } from '../middleware/teacherBatchScopeMiddleware.js';

// Use memory storage — Vercel's filesystem is read-only at runtime.
// The controller receives the file as req.file.buffer and handles storage separately.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

const router = express.Router();
router.use(authMiddleware);

router.get(
  '/',
  permissionMiddleware('resource.students'),
  teacherBatchScopeMiddleware,
  getStudents,
);
router.post(
  '/',
  permissionMiddleware('resource.students'),
  teacherBatchScopeMiddleware,
  upload.single('photograph'),
  createStudent,
);
router.put(
  '/:id',
  permissionMiddleware('resource.students'),
  teacherBatchScopeMiddleware,
  upload.single('photograph'),
  updateStudent,
);
router.delete(
  '/:id',
  permissionMiddleware('resource.students'),
  teacherBatchScopeMiddleware,
  deleteStudent,
);

export default router;
