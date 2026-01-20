import response from '../../../utils/response.js';
import SongRepositories from '../repositories/repositories.js';

export const postSong = async (req, res) => {
  const { title, year, performer, genre, duration, albumId } = req.body;
  const song = await SongRepositories.createSong({
    title,
    year,
    performer,
    genre,
    duration,
    albumId,
  });

  return response(res, 201, 'Lagu berhasil ditambahkan', {
    songId: song.id,
  });
};

export const getSongs = async (req, res) => {
  const { title, performer } = req.validated;
  const songs = await SongRepositories.getSongs({ title, performer });
  return response(res, 200, 'Lagu sukses ditampilkan', { songs: songs });
};

export const getSongById = async (req, res) => {
  const { id } = req.params;
  const song = await SongRepositories.getSongById(id);

  return response(res, 200, 'Lagu sukses ditampilkan', { song });
};

export const putSong = async (req, res) => {
  const { id } = req.params;
  const { title, year, performer, genre, duration, albumId } = req.body;

  await SongRepositories.updateSong({
    id,
    title,
    year,
    performer,
    genre,
    duration,
    albumId,
  });

  return response(res, 200, 'Lagu berhasil diperbarui');
};

export const deleteSong = async (req, res) => {
  const { id } = req.params;
  await SongRepositories.deleteSong(id);

  return response(res, 200, 'Lagu berhasil dihapus');
};
