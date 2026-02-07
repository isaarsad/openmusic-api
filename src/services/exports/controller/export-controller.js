import response from '../../../utils/response.js';
import exportService from '../producer/export-service.js';
import playlistRepositories from '../../playlists/repositories/playlist-repositories.js';

export const exportPlaylists = async (req, res) => {
  const { playlistId } = req.params;
  const { targetEmail } = req.validatedBody;
  const { userId } = req.user;

  await playlistRepositories.verifyPlaylistOwner(playlistId, userId);

  const message = {
    playlistId,
    targetEmail,
  };

  await exportService.sendMessage('export:playlists', JSON.stringify(message));
  response(res, 201, 'Permintaan Anda sedang kami proses');
};
