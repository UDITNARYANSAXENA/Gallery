import express from 'express';
import upload from '../middleware/multer.js';
import { requireClerkAuth, isAdmin } from '../middleware/clerkAuth.js';
import {
  uploadImage,
  getImages,
  getImageById,
  deleteImage,
  updateImage,
  likeImage
} from '../controllers/imageController.js';

const router = express.Router();

// Public routes
router.get('/', getImages);
router.get('/:id', getImageById); // Can be public or protected – currently public
router.post('/like/:id', requireClerkAuth, likeImage);

// Admin only routes
router.post('/upload', requireClerkAuth, isAdmin, upload.single('image'), uploadImage);
router.delete('/:id', requireClerkAuth, isAdmin, deleteImage);
router.put('/:id', requireClerkAuth, isAdmin, upload.single('image'), updateImage);

export default router;