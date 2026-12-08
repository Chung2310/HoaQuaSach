import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

if (process.env.APP_CONTAINER !== '1') {
  dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
}
