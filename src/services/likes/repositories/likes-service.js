import { Pool } from 'pg';
import { nanoid } from 'nanoid';
import { InvariantError } from '../../../exceptions/index.js';
import CacheService from '../../../cache/redis-service.js';
import albumRepositories from '../../albums/repositories/album-repositories.js';

class LikesService {
  constructor() {
    this.pool = new Pool();
    this.cacheService = new CacheService();
    this.albumRepositories = albumRepositories;
  }

  async addLike(userId, albumId) {
    await this.albumRepositories.getAlbumById(albumId);

    const checkQuery = {
      text: 'SELECT id FROM user_album_likes WHERE user_id = $1 AND album_id = $2',
      values: [userId, albumId],
    };
    const checkResult = await this.pool.query(checkQuery);

    if (checkResult.rowCount > 0) {
      throw new InvariantError('Anda sudah menyukai album ini');
    }

    const id = `like-${nanoid(16)}`;
    const insertQuery = {
      text: 'INSERT INTO user_album_likes VALUES($1, $2, $3) RETURNING id',
      values: [id, userId, albumId],
    };

    const insertResult = await this.pool.query(insertQuery);

    if (!insertResult.rows[0]) {
      throw new InvariantError('Gagal menyukai album');
    }

    try {
      await this.cacheService.delete(`likes:${albumId}`);
    } catch (error) {
      console.error('Redis error (ignored):', error.message);
    }
  }

  async deleteLike(userId, albumId) {
    const query = {
      text: 'DELETE FROM user_album_likes WHERE user_id = $1 AND album_id = $2 RETURNING id',
      values: [userId, albumId],
    };

    const result = await this.pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError('Like tidak ditemukan');
    }

    try {
      await this.cacheService.delete(`likes:${albumId}`);
    } catch (error) {
      console.error('Redis error (ignored):', error.message);
    }
  }

  async getLikesCount(albumId) {
    try {
      const cache = await this.cacheService.get(`likes:${albumId}`);
      if (cache) {
        return {
          likes: JSON.parse(cache),
          isCache: true,
        };
      }
    } catch (error) {
      console.error('Redis Get Error (Ignored):', error.message);
    }

    await this.albumRepositories.getAlbumById(albumId);

    const query = {
      text: 'SELECT COUNT(id) FROM user_album_likes WHERE album_id = $1',
      values: [albumId],
    };

    const result = await this.pool.query(query);
    const likes = Number(result.rows[0].count);

    try {
      await this.cacheService.set(`likes:${albumId}`, JSON.stringify(likes));
    } catch (error) {
      console.error('Redis Set Error (Ignored):', error.message);
    }

    return {
      likes,
      isCache: false,
    };
  }
}

export default new LikesService();
