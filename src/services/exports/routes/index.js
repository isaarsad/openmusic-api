import { Router } from 'express';
import authenticationToken from '../../../middlewares/auth.js';
import { validatePayload } from '../../../middlewares/validate.js';
import { exportPayloadSchema } from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';
import { exportPlaylists } from '../controller/export-controller.js';

const router = Router();

router.post(
  '/playlists/:playlistId',
  authenticationToken,
  validatePayload(exportPayloadSchema),
  asyncHandler(exportPlaylists),
);

export default router;
