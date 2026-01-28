import authenticationRepositories from '../repositories/authentication-repositories.js';
import userRepositories from '../../users/repositories/user-repositories.js';
import TokenManager from '../../../security/token-manager.js';
import response from '../../../utils/response.js';

export const login = async (req, res) => {
  const { username, password } = req.validatedBody;
  const userId = await userRepositories.verifyUserCredential(
    username,
    password,
  );

  const accessToken = TokenManager.generateAccessToken({ id: userId });
  const refreshToken = TokenManager.generateRefreshToken({ id: userId });

  await authenticationRepositories.addRefreshToken(refreshToken);

  return response(res, 201, 'Authentication berhasil ditambahkan', {
    accessToken,
    refreshToken,
  });
};

export const refreshToken = async (req, res) => {
  const { refreshToken } = req.validatedBody;

  const { id } = TokenManager.verifyRefreshToken(refreshToken);
  await authenticationRepositories.verifyRefreshToken(refreshToken);

  const accessToken = TokenManager.generateAccessToken({ id });

  return response(res, 200, 'Access Token berhasil diperbarui', {
    accessToken,
  });
};

export const logout = async (req, res) => {
  const { refreshToken } = req.validatedBody;
  await authenticationRepositories.verifyRefreshToken(refreshToken);
  await authenticationRepositories.deleteRefreshToken(refreshToken);

  return response(res, 200, 'Refresh token berhasil dihapus');
};
