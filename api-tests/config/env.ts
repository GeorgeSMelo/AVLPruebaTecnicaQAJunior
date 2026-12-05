import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const apiConfig = {
  baseUrl: process.env.API_BASE_URL || 'https://dummyjson.com',
  maxResponseTimeMs: Number(process.env.API_TIMEOUT_MS || 1500),
  auth: {
    username: process.env.API_AUTH_USERNAME || 'PruebaAVL',
    password: process.env.API_AUTH_PASSWORD || '123456',
  },
};