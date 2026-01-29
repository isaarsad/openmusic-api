import { nanoid } from 'nanoid';
import { Pool } from 'pg';
import InvariantError from '../../../exceptions/invariant-error.js';

class ActivityRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async logActivity({ playlistId, songId, userId, action }) {
    const id = `activity-${nanoid(16)}`;
    const time = new Date().toISOString();

    const query = {
      text: 'INSERT INTO playlist_song_activities(id, playlist_id, song_id, user_id, action, time) VALUES($1, $2, $3, $4, $5, $6) RETURNING id',
      values: [id, playlistId, songId, userId, action, time],
    };

    const result = await this.pool.query(query);

    if (!result.rows[0]) {
      throw new InvariantError('Activity gagal ditambahkan');
    }

    return result.rows[0];
  }

  async getActivities(playlistId) {
    const query = {
      text: `SELECT u.username, s.title, a.action, a.time
             FROM playlist_song_activities a
             JOIN users u ON a.user_id = u.id
             JOIN songs s ON a.song_id = s.id
             WHERE a.playlist_id = $1
             ORDER BY a.time ASC`,
      values: [playlistId],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }
}

export default new ActivityRepositories();
