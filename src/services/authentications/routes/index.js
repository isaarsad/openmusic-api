import { Router } from 'express';
import {
  login,
  refreshToken,
  logout,
} from '../controller/authentication-controller.js';
import { validatePayload } from '../../../middlewares/validate.js';
import {
  authenticationPayloadSchema,
  refreshTokenPayloadSchema,
} from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';

const router = Router();

router.post(
  '/',
  validatePayload(authenticationPayloadSchema),
  asyncHandler(login),
);
router.put(
  '/',
  validatePayload(refreshTokenPayloadSchema),
  asyncHandler(refreshToken),
);
router.delete(
  '/',
  validatePayload(refreshTokenPayloadSchema),
  asyncHandler(logout),
);

export default router;
