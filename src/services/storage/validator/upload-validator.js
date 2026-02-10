import { fileTypeFromBuffer } from 'file-type';
import ClientError from '../../../exceptions/client-error.js';

const UploadsValidator = {
  async validateImageHeaders(buffer) {
    const type = await fileTypeFromBuffer(buffer);

    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!type || !allowedMimeTypes.includes(type.mime)) {
      throw new ClientError('Only image files are allowed');
    }
  },
};

export default UploadsValidator;
