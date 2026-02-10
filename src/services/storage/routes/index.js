import express from 'express';
import { uploadCoverImage } from '../controller/upload-controller.js';
import asyncHandler from '../../../utils/asyncHandler.js';
import { upload } from '../upload/upload-config.js';

const router = express.Router({ mergeParams: true });

router.post('/', upload.single('cover'), asyncHandler(uploadCoverImage));

export default router;
