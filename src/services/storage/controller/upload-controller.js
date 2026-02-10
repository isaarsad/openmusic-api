import InvariantError from '../../../exceptions/invariant-error.js';
import response from '../../../utils/response.js';
import uploadService from '../upload/upload-service.js';
import albumRepositories from '../../albums/repositories/album-repositories.js';

export const uploadCoverImage = async (req, res, next) => {
  const { albumId } = req.params;

  if (!req.file || !req.file.buffer) {
    return next(new InvariantError('No file uploaded'));
  }

  const fileLocation = await uploadService.writeFile(req.file);

  await albumRepositories.editAlbumCoverById(albumId, fileLocation);

  return response(res, 201, 'Sampul berhasil diunggah', { fileLocation });
};
