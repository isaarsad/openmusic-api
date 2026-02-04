import express from 'express';
import {
  postSong,
  getSongs,
  getSongById,
  putSong,
  deleteSong,
} from '../controller/song-controller.js';
import {
  validatePayload,
  validateQuery,
} from '../../../middlewares/validate.js';
import { songPayloadSchema, songQuerySchema } from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';

const router = express.Router();

//endpoint put menggunakan validasi yg sama karena schema validasinya sama
router.post('/', validatePayload(songPayloadSchema), asyncHandler(postSong));
router.get('/', validateQuery(songQuerySchema), asyncHandler(getSongs));
router.get('/:songId', asyncHandler(getSongById));
router.put(
  '/:songId',
  validatePayload(songPayloadSchema),
  asyncHandler(putSong),
);
router.delete('/:songId', asyncHandler(deleteSong));

export default router;
