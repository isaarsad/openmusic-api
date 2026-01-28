import { nanoid } from 'nanoid';
import { Pool } from 'pg';
import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import AuthorizationError from '../../../exceptions/authorization-error.js';
import collaborationRepositories from '../../collaborations/repositories/collaboration-repositories.js';

class PlaylistRepositories {
  constructor() {
    this.pool = new Pool();
    this.collaborationRepositories = collaborationRepositories;
  }

  async createPlaylist({ name, owner }) {
    const id = `playlist-${nanoid(16)}`;
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const query = {
      text: 'INSERT INTO playlists(id, name, owner, created_at, updated_at) VALUES($1, $2, $3, $4, $5) RETURNING id',
      values: [id, name, owner, createdAt, updatedAt],
    };

    const result = await this.pool.query(query);

    if (!result.rows[0]) {
      throw new InvariantError('Playlist gagal ditambahkan');
    }

    return result.rows[0];
  }

  async _getPlaylistById(id) {
    const query = {
      text: 'SELECT * FROM playlists WHERE id = $1',
      values: [id],
    };
    const result = await this.pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Playlist tidak ditemukan');
    }
    return result.rows[0];
  }

  async getPlaylistsByOwner(owner) {
    const query = {
      text: `SELECT p.id, p.name, u.username FROM playlists p 
            LEFT JOIN users u ON p.owner = u.id 
            LEFT JOIN collaborations c ON c.playlist_id = p.id 
            WHERE p.owner = $1 OR c.user_id = $1`,
      values: [owner],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  async deletePlaylist(id) {
    const query = {
      text: 'DELETE FROM playlists WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this.pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Playlist gagal dihapus. Id tidak ditemukan');
    }
  }

  async addSongToPlaylist(playlistId, songId) {
    try {
      const id = `ps-${nanoid(16)}`;
      const query = {
        text: 'INSERT INTO playlist_songs(id, playlist_id, song_id) VALUES($1, $2, $3) RETURNING id',
        values: [id, playlistId, songId],
      };

      const result = await this.pool.query(query);

      if (!result.rows[0]) {
        throw new InvariantError('Lagu gagal ditambahkan ke playlist');
      }

      return result.rows[0];
    } catch (error) {
      // mengatasi Error Code 23505 (Unique Constraint Violation), jika lagu yg sama dimasukkan ke playlist yg sama
      if (error.code === '23505') {
        throw new InvariantError('Lagu sudah ada di dalam playlist');
      }

      throw error;
    }
  }

  async getPlaylistWithSongs(playlistId) {
    const queryPlaylist = {
      text: 'SELECT p.id, p.name, u.username FROM playlists p LEFT JOIN users u ON p.owner = u.id WHERE p.id = $1',
      values: [playlistId],
    };

    const playlistResult = await this.pool.query(queryPlaylist);
    if (!playlistResult.rowCount) {
      throw new NotFoundError('Playlist tidak ditemukan');
    }

    const querySongs = {
      text: 'SELECT s.id, s.title, s.performer FROM songs s JOIN playlist_songs ps ON ps.song_id = s.id WHERE ps.playlist_id = $1',
      values: [playlistId],
    };

    const songResult = await this.pool.query(querySongs);
    return { ...playlistResult.rows[0], songs: songResult.rows };
  }

  async deleteSongFromPlaylist(playlistId, songId) {
    const query = {
      text: 'DELETE FROM playlist_songs WHERE playlist_id = $1 AND song_id = $2 RETURNING id',
      values: [playlistId, songId],
    };

    const result = await this.pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError(
        'Lagu gagal dihapus. Lagu tidak ditemukan di playlist ini',
      );
    }
  }

  async verifyPlaylistOwner(id, owner) {
    const playlist = await this._getPlaylistById(id);
    if (playlist.owner !== owner) {
      throw new AuthorizationError('Anda tidak berhak mengakses resource ini');
    }
  }

  async verifyPlaylistAccess(playlistId, userId) {
    const playlist = await this._getPlaylistById(playlistId);
    if (playlist.owner === userId) return;

    await this.collaborationRepositories.verifyCollaborator(playlistId, userId);
  }
}

export default new PlaylistRepositories();
