import response from '../../../utils/response.js';
import playlistRepositories from '../repositories/playlist-repositories.js';
import songRepositories from '../../songs/repositories/song-repositories.js';

export const postPlaylist = async (req, res) => {
  const { name } = req.validatedBody;
  const { id: owner } = req.user;

  const playlist = await playlistRepositories.createPlaylist({ name, owner });
  console.log(playlist);

  return response(res, 201, 'Playlist berhasil ditambahkan', {
    playlistId: playlist.id,
  });
};

export const getPlaylists = async (req, res) => {
  const { id: owner } = req.user;
  const playlists = await playlistRepositories.getPlaylistsByOwner(owner);

  return response(res, 200, 'Playlist sukses ditampilkan', { playlists });
};

export const deletePlaylist = async (req, res) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  await playlistRepositories.verifyPlaylistOwner(id, owner);
  await playlistRepositories.deletePlaylist(id);

  return response(res, 200, 'Playlists berhasil dihapus');
};

export const postSongToPlaylist = async (req, res) => {
  const { id: playlistId } = req.params;
  const { songId } = req.validatedBody;
  const { id: credentialId } = req.user;

  await playlistRepositories.verifyPlaylistOwner(playlistId, credentialId);
  await songRepositories.verifySongExist(songId);

  //await playlistRepositories.addSongToPlaylist(playlistId, songId);
  //return response(res, 201, 'Lagu berhasil ditambahkan ke playlist', song);
  const song = await playlistRepositories.addSongToPlaylist(playlistId, songId);

  return response(res, 201, 'Lagu berhasil ditambahkan ke playlist', song);
};

export const getPlaylistSongs = async (req, res) => {
  const { id: playlistId } = req.params;
  const { id: owner } = req.user;

  await playlistRepositories.verifyPlaylistOwner(playlistId, owner);
  const playlist = await playlistRepositories.getPlaylistWithSongs(playlistId);

  return response(res, 200, 'Playlist sukses ditampilkan', {
    playlist,
  });
};

export const deleteSongFromPlaylist = async (req, res) => {
  const { id: playlistId } = req.params;
  const { songId } = req.validatedBody;
  const { id: owner } = req.user;

  await playlistRepositories.verifyPlaylistOwner(playlistId, owner);
  await playlistRepositories.deleteSongFromPlaylist(playlistId, songId);

  return response(res, 200, 'Lagu berhasil dihapus dari playlist');
};
