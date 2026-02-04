import response from '../../../utils/response.js';
import playlistRepositories from '../repositories/playlist-repositories.js';
import songRepositories from '../../songs/repositories/song-repositories.js';
import activityRepositories from '../repositories/activity-repositories.js';

export const postPlaylist = async (req, res) => {
  const { name } = req.validatedBody;
  const { userId: owner } = req.user;

  const playlist = await playlistRepositories.createPlaylist({ name, owner });

  return response(res, 201, 'Playlist berhasil ditambahkan', {
    playlistId: playlist.id,
  });
};

export const getPlaylists = async (req, res) => {
  const { userId: owner } = req.user;
  const playlists = await playlistRepositories.getPlaylistsByOwner(owner);

  return response(res, 200, 'Playlist sukses ditampilkan', { playlists });
};

export const deletePlaylist = async (req, res) => {
  const { playlistId } = req.params;
  const { userId: owner } = req.user;

  await playlistRepositories.verifyPlaylistOwner(playlistId, owner);
  await playlistRepositories.deletePlaylist(playlistId);

  return response(res, 200, 'Playlists berhasil dihapus');
};

export const postSongToPlaylist = async (req, res) => {
  const { playlistId } = req.params;
  const { songId } = req.validatedBody;
  const { userId } = req.user;

  await playlistRepositories.verifyPlaylistAccess(playlistId, userId);
  await songRepositories.verifySongExist(songId);

  const song = await playlistRepositories.addSongToPlaylist(playlistId, songId);
  await activityRepositories.logActivity({
    playlistId,
    songId,
    userId,
    action: 'add',
  });

  return response(res, 201, 'Lagu berhasil ditambahkan ke playlist', song);
};

export const getPlaylistSongs = async (req, res) => {
  const { playlistId } = req.params;
  const { userId: owner } = req.user;

  await playlistRepositories.verifyPlaylistAccess(playlistId, owner);
  const playlist = await playlistRepositories.getPlaylistWithSongs(playlistId);

  return response(res, 200, 'Playlist sukses ditampilkan', {
    playlist,
  });
};

export const deleteSongFromPlaylist = async (req, res) => {
  const { playlistId } = req.params;
  const { songId } = req.validatedBody;
  const { userId } = req.user;

  await playlistRepositories.verifyPlaylistAccess(playlistId, userId);
  await playlistRepositories.deleteSongFromPlaylist(playlistId, songId);
  await activityRepositories.logActivity({
    playlistId,
    songId,
    userId,
    action: 'delete',
  });
  return response(res, 200, 'Lagu berhasil dihapus dari playlist');
};

export const getPlaylistActivities = async (req, res) => {
  const { playlistId } = req.params;
  const { userId: credentialId } = req.user;

  await playlistRepositories.verifyPlaylistAccess(playlistId, credentialId);

  const activities = await activityRepositories.getActivities(playlistId);

  return response(res, 200, 'Aktivitas berhasil ditampilkan', {
    playlistId,
    activities,
  });
};
