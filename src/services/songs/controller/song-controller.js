import response from '../../../utils/response.js';
import songRepositories from '../repositories/song-repositories.js';

export const postSong = async (req, res) => {
  const { title, year, performer, genre, duration, albumId } =
    req.validatedBody;
  const song = await songRepositories.createSong({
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
  const { title, performer } = req.validatedQuery;
  const songs = await songRepositories.getSongs({ title, performer });
  return response(res, 200, 'Lagu sukses ditampilkan', { songs: songs });
};

export const getSongById = async (req, res) => {
  const { id } = req.params;
  const song = await songRepositories.getSongById(id);

  return response(res, 200, 'Lagu sukses ditampilkan', { song });
};

export const putSong = async (req, res) => {
  const { id } = req.params;
  const { title, year, performer, genre, duration, albumId } =
    req.validatedBody;

  await songRepositories.updateSong({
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
  await songRepositories.deleteSong(id);

  return response(res, 200, 'Lagu berhasil dihapus');
};
