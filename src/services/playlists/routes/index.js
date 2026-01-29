import express from 'express';
import {
  postPlaylist,
  postSongToPlaylist,
  getPlaylistSongs,
  getPlaylists,
  deletePlaylist,
  deleteSongFromPlaylist,
  getPlaylistActivities,
} from '../controller/playlist-controller.js';
import { validatePayload } from '../../../middlewares/validate.js';
import {
  playlistPayloadSchema,
  songIdPayloadSchema,
} from '../validator/schema.js';
import asyncHandler from '../../../utils/asyncHandler.js';
import authenticationToken from '../../../middlewares/auth.js';

const router = express.Router();

router.post(
  '/',
  authenticationToken,
  validatePayload(playlistPayloadSchema),
  asyncHandler(postPlaylist),
);
router.get('/', authenticationToken, asyncHandler(getPlaylists));
router.delete('/:id', authenticationToken, asyncHandler(deletePlaylist));
router.post(
  '/:id/songs',
  authenticationToken,
  validatePayload(songIdPayloadSchema),
  asyncHandler(postSongToPlaylist),
);
router.get('/:id/songs', authenticationToken, asyncHandler(getPlaylistSongs));
router.delete(
  '/:id/songs',
  authenticationToken,
  validatePayload(songIdPayloadSchema),
  asyncHandler(deleteSongFromPlaylist),
);
router.get(
  '/:id/activities',
  authenticationToken,
  asyncHandler(getPlaylistActivities),
);

export default router;
