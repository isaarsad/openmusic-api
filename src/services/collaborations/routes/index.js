import express from 'express';
import {
  postCollaboration,
  deleteCollaboration,
} from '../controller/collaboration-controller.js';
import { validatePayload } from '../../../middlewares/validate.js';
import { collaborationPayloadSchema } from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';
import authenticationToken from '../../../middlewares/auth.js';

const router = express.Router();

router.post(
  '/',
  authenticationToken,
  validatePayload(collaborationPayloadSchema),
  asyncHandler(postCollaboration),
);
router.delete(
  '/',
  authenticationToken,
  validatePayload(collaborationPayloadSchema),
  asyncHandler(deleteCollaboration),
);

export default router;
