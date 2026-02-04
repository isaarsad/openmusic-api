import response from '../../../utils/response.js';
import userRepositories from '../repositories/user-repositories.js';

export const postUser = async (req, res) => {
  const { username, password, fullname } = req.validatedBody;

  await userRepositories.verifyNewUsername(username);

  const { id: userId } = await userRepositories.createUser({
    username,
    password,
    fullname,
  });

  return response(res, 201, 'User berhasil ditambahkan', { userId });
};

export const getUserById = async (req, res) => {
  const { userId } = req.params;
  const user = await userRepositories.getUserById(userId);

  return response(res, 200, 'User berhasil ditampilkan', { user });
};
