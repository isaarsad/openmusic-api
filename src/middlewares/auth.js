import AuthenticationError from '../exceptions/authentication-error.js';
import TokenManager from '../security/token-manager.js';
import response from '../utils/response.js';

const authenticationToken = async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      throw new AuthenticationError(
        'Silakan login untuk mengakses resource ini',
      );
    }

    const token = authorization.split(' ')[1];
    if (!token) {
      throw new AuthenticationError('Format token tidak valid.');
    }

    const payload = await TokenManager.verifyAccessToken(token);
    // TAMBAHIN INI BUAT NGINTIP:
    console.log('Isi Token:', payload);
    req.user = { id: payload.id };
    return next();
  } catch (error) {
    return response(res, 401, error.message, null);
  }
};

export default authenticationToken;
