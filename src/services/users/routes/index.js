import express from 'express';
import { postUser, getUserById } from '../controller/user-controller.js';
import { validatePayload } from '../../../middlewares/validate.js';
import { userPayloadSchema } from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';

const router = express.Router();

router.post('/', validatePayload(userPayloadSchema), asyncHandler(postUser));
router.get('/:userId', asyncHandler(getUserById));

export default router;
