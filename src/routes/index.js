import { Router } from 'express';
import albums from '../services/albums/routes/index.js';
import songs from '../services/songs/routes/index.js';
import users from '../services/users/routes/index.js';
import authentications from '../services/authentications/routes/index.js';
import playlists from '../services/playlists/routes/index.js';
import collaborations from '../services/collaborations/routes/index.js';
import exports from '../services/exports/routes/index.js';

const router = Router();

router.use('/albums', albums);
router.use('/songs', songs);
router.use('/users', users);
router.use('/authentications', authentications);
router.use('/playlists', playlists);
router.use('/collaborations', collaborations);
router.use('/export', exports);

export default router;
