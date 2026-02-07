// mengimpor dotenv dan menjalankan konfigurasinya
import 'dotenv/config';

const loadEnv = (key) => {
  const value = process.env[key];

  if (value === undefined) {
    throw new Error(`Config Error: ${key} is missing from .env`);
  }

  return value;
};

const config = {
  app: {
    host: loadEnv('HOST'),
    port: loadEnv('PORT'),
  },
  pg: {
    user: loadEnv('PGUSER'),
    host: loadEnv('PGHOST'),
    database: loadEnv('PGDATABASE'),
    password: loadEnv('PGPASSWORD'),
    port: loadEnv('PGPORT'),
  },
  token: {
    accessTokenKey: loadEnv('ACCESS_TOKEN_KEY'),
    accessTokenAge: Number(loadEnv('ACCESS_TOKEN_AGE')),
    refreshTokenKey: loadEnv('REFRESH_TOKEN_KEY'),
    refreshTokenAge: Number(loadEnv('REFRESH_TOKEN_AGE')),
  },
  s3: {
    bucketName: loadEnv('AWS_BUCKET_NAME'),
  },
  rabbitMq: {
    server: loadEnv('RABBITMQ_SERVER'),
  },
  redis: {
    host: loadEnv('REDIS_SERVER'),
  },
};

export default config;
