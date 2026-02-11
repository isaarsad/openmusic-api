import response from '../../../utils/response.js';
import likesService from '../repositories/likes-service.js';

export const postLike = async (req, res) => {
  const { userId } = req.user;
  const { albumId } = req.params;

  await likesService.addLike(userId, albumId);

  return response(res, 201, 'Menyukai album');
};

export const deleteLike = async (req, res) => {
  const { userId } = req.user;
  const { albumId } = req.params;

  await likesService.deleteLike(userId, albumId);

  return response(res, 200, 'Batal menyukai album');
};

export const getAlbumLikes = async (req, res) => {
  const { albumId } = req.params;

  const { likes, isCache } = await likesService.getLikesCount(albumId);

  if (isCache) {
    res.header('X-Data-Source', 'cache');
  }

  return response(res, 200, 'Jumlah suka berhasil ditampilkan', { likes });
};
