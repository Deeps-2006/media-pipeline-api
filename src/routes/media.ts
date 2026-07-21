import { Router } from 'express';
import { upload } from '../config/upload.js';
import { uploadImage, getTaskStatus } from '../controllers/mediaController.js';

const router = Router();

// Notice these paths are relative to where the router is mounted!
router.post('/upload', upload.single('image'), uploadImage);
router.get('/status/:id', getTaskStatus);

export default router;