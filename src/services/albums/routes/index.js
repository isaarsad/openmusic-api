import express from 'express';
import {
  postAlbum,
  getAlbums,
  getAlbumById,
  putAlbum,
  deleteAlbum,
} from '../controller/album-controller.js';
import {
  validatePayload,
  validateQuery,
} from '../../../middlewares/validate.js';
import { albumPayloadSchema, albumQuerySchema } from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';
import storageRoutes from '../../storage/routes/index.js';
import likesRoutes from '../../likes/routes/index.js';

const router = express.Router();

//endpoint put menggunakan validasi yg sama karena schema validasinya sama
router.post('/', validatePayload(albumPayloadSchema), asyncHandler(postAlbum));
router.get('/', validateQuery(albumQuerySchema), asyncHandler(getAlbums));
router.get('/:albumId', asyncHandler(getAlbumById));
router.put(
  '/:albumId',
  validatePayload(albumPayloadSchema),
  asyncHandler(putAlbum),
);
router.delete('/:albumId', asyncHandler(deleteAlbum));

router.use('/:albumId/covers', storageRoutes);

router.use('/:albumId/likes', likesRoutes);

export default router;
