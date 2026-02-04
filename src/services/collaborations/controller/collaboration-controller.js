import response from '../../../utils/response.js';
import collaborationRepositories from '../repositories/collaboration-repositories.js';
import playlistRepositories from '../../playlists/repositories/playlist-repositories.js';
import userRepositories from '../../users/repositories/user-repositories.js';

export const postCollaboration = async (req, res) => {
  const { userId: owner } = req.user;
  const { playlistId, userId } = req.validatedBody;

  await playlistRepositories.verifyPlaylistOwner(playlistId, owner);
  await userRepositories.getUserById(userId);
  const collaboration = await collaborationRepositories.addCollaboration(
    playlistId,
    userId,
  );

  return response(res, 201, 'Kolaborasi berhasil ditambahkan', {
    collaborationId: collaboration.id,
  });
};

export const deleteCollaboration = async (req, res) => {
  const { userId: owner } = req.user;
  const { playlistId, userId } = req.validatedBody;

  await playlistRepositories.verifyPlaylistOwner(playlistId, owner);
  await collaborationRepositories.deleteCollaboration(playlistId, userId);

  return response(res, 200, 'Kolaborasi berhasil dihapus');
};
