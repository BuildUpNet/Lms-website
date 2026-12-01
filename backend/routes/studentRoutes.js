import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { createStudent, deleteStudent, getStudents, updateStudent } from '../controllers/studentController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { permissionMiddleware } from '../middleware/permissionMiddleware.js';
import { teacherBatchScopeMiddleware } from '../middleware/teacherBatchScopeMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const uploadDir = path.join(__dirname, '..', 'uploads', 'students');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename:    (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `student_${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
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
