import jwt from 'jsonwebtoken';
import InvariantError from '../exceptions/invariant-error.js';

const TokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, {
      expiresIn: Number(process.env.ACCESS_TOKEN_AGE),
    }),

  generateRefreshToken: (payload) =>
    jwt.sign(payload, process.env.REFRESH_TOKEN_KEY, {
      expiresIn: Number(process.env.REFRESH_TOKEN_AGE),
    }),

  verifyRefreshToken: (refreshToken) => {
    try {
      const artifacts = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
      return artifacts;
    } catch {
      throw new InvariantError('Refresh token tidak valid');
    }
  },

  verifyAccessToken: (accessToken) => {
    try {
      const artifacts = jwt.verify(accessToken, process.env.ACCESS_TOKEN_KEY);
      return artifacts;
    } catch {
      throw new InvariantError('Access token tidak valid');
    }
  },
};

export default TokenManager;
