import response from '../../../utils/response.js';
import AlbumRepositories from '../repositories/repositories.js';

export const postAlbum = async (req, res) => {
  const { name, year } = req.body;
  const album = await AlbumRepositories.createAlbum({
    name,
    year,
  });

  return response(res, 201, 'Album berhasil ditambahkan', {
    albumId: album.id,
  });
};

export const getAlbums = async (req, res) => {
  const albums = await AlbumRepositories.getAlbums();
  return response(res, 200, 'Album sukses ditampilkan', { albums: albums });
};

export const getAlbumById = async (req, res) => {
  const { id } = req.params;
  const album = await AlbumRepositories.getAlbumById(id);

  return response(res, 200, 'Album sukses ditampilkan', { album });
};

export const putAlbum = async (req, res) => {
  const { id } = req.params;
  const { name, year } = req.body;

  await AlbumRepositories.updateAlbum({
    id,
    name,
    year,
  });

  return response(res, 200, 'Album berhasil diperbarui');
};

export const deleteAlbum = async (req, res) => {
  const { id } = req.params;
  await AlbumRepositories.deleteAlbum(id);

  return response(res, 200, 'Album berhasil dihapus');
};
