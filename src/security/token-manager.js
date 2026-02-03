import jwt from 'jsonwebtoken';
import InvariantError from '../exceptions/invariant-error.js';
import config from '../utils/config.js';

const TokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, config.token.accessTokenKey, {
      expiresIn: config.token.accessTokenAge,
    }),

  generateRefreshToken: (payload) =>
    jwt.sign(payload, config.token.refreshTokenKey, {
      expiresIn: config.token.refreshTokenAge,
    }),

  verifyRefreshToken: (refreshToken) => {
    try {
      const artifacts = jwt.verify(refreshToken, config.token.refreshTokenKey);
      return artifacts;
    } catch {
      throw new InvariantError('Refresh token tidak valid');
    }
  },

  verifyAccessToken: (accessToken) => {
    try {
      const artifacts = jwt.verify(accessToken, config.token.accessTokenKey);
      return artifacts;
    } catch {
      throw new InvariantError('Access token tidak valid');
    }
  },
};

export default TokenManager;
