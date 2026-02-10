import multer from 'multer';
import ClientError from '../../../exceptions/client-error.js';

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 500 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype || !file.mimetype.startsWith('image/')) {
      return cb(new ClientError('Only image files are allowed'), false);
    }

    cb(null, true);
  },
});
