import path from 'path';
import dotenv from 'dotenv';

const envName = process.env.ENV ?? 'qa';
dotenv.config({ path: path.resolve(__dirname, `${envName}.env`), quiet: true });

export const env = {
  name: envName,
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com',
  // Public demo credentials of Restful Booker; override with CI secrets for a real app
  apiUser: process.env.API_USER ?? 'admin',
  apiPassword: process.env.API_PASSWORD ?? 'password123',
};
