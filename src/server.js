import server from './server/index.js';
import config from './utils/config.js';

//mengakses .env
const host = config.app.host;
const port = config.app.port;

server.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});
