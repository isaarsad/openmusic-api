import { createClient } from 'redis';
import config from '../utils/config.js';

class CacheService {
  constructor() {
    this._client = createClient({
      socket: {
        host: config.redis.host,
      },
    });

    this._client.on('error', (error) => {
      console.error(error);
    });

    this._client.connect().catch((err) => {
      console.error('Gagal menghubungkan ke Redis:', err);
    });
  }

  // Method wrapper untuk menyimpan data
  async set(key, value, expirationInSeconds = 1800) {
    await this._client.set(key, value, {
      EX: expirationInSeconds,
    });
  }

  // Method wrapper untuk mengambil data
  async get(key) {
    const result = await this._client.get(key);
    return result;
  }

  // Method wrapper untuk menghapus data
  async delete(key) {
    return await this._client.del(key);
  }
}

export default CacheService;
