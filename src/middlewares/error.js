import response from '../utils/response.js';
import { ClientError } from '../exceptions/index.js';
import multer from 'multer';

const ErrorHandler = (err, req, res, _next) => {
  // Handle ClientError and its subclasses (InvariantError, NotFoundError)
  if (err instanceof ClientError) {
    return response(res, err.statusCode, err.message, null);
  }

  // Handle Joi validation errors
  if (err.isJoi) {
    // console.log(err); aktifkan kode ini jika isi error Joi
    return response(res, 400, err.details[0].message, null);
  }

  // Handle multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return response(res, 413, 'Ukuran file melebihi batas', null);
    }

    return response(res, 400, err.message, null);
  }

  const status = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  console.error('Unhandled error:', err);
  return response(res, status, message, null);
};

export default ErrorHandler;
