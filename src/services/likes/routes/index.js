import express from 'express';
import {
  postLike,
  deleteLike,
  getAlbumLikes,
} from '../controller/likes-controller.js';
import asyncHandler from '../../../utils/asyncHandler.js';
import authenticationToken from '../../../middlewares/auth.js';

const router = express.Router({ mergeParams: true });

router.post('/', authenticationToken, asyncHandler(postLike));
router.delete('/', authenticationToken, asyncHandler(deleteLike));
router.get('/', asyncHandler(getAlbumLikes));

export default router;
