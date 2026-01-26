import response from '../../../utils/response.js';
import albumRepositories from '../repositories/album-repositories.js';

export const postAlbum = async (req, res) => {
  const { name, year } = req.validatedBody;
  const album = await albumRepositories.createAlbum({
    name,
    year,
  });

  return response(res, 201, 'Album berhasil ditambahkan', {
    albumId: album.id,
  });
};

export const getAlbums = async (req, res) => {
  const albums = await albumRepositories.getAlbums();
  return response(res, 200, 'Album sukses ditampilkan', { albums: albums });
};

export const getAlbumById = async (req, res) => {
  const { id } = req.params;
  const album = await albumRepositories.getAlbumById(id);

  return response(res, 200, 'Album sukses ditampilkan', { album });
};

export const putAlbum = async (req, res) => {
  const { id } = req.params;
  const { name, year } = req.validatedBody;

  await albumRepositories.updateAlbum({
    id,
    name,
    year,
  });

  return response(res, 200, 'Album berhasil diperbarui');
};

export const deleteAlbum = async (req, res) => {
  const { id } = req.params;
  await albumRepositories.deleteAlbum(id);

  return response(res, 200, 'Album berhasil dihapus');
};
