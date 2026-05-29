const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const trim = (value) => (typeof value === 'string' ? value.trim() : '');

const NODE_ENV = trim(process.env.NODE_ENV) || 'development';
const isProduction = NODE_ENV === 'production';

const PORT = Number(process.env.PORT) || 8080;

const MONGO_URI = trim(process.env.MONGO_URI) || trim(process.env.MONGO_URL);

const JWT_SECRET = trim(process.env.JWT_SECRET);

const CLIENT_URL =
  trim(process.env.CLIENT_URL) ||
  (isProduction ? '' : 'http://localhost:5173');

const PRODUCTION_API_URL = trim(process.env.PRODUCTION_API_URL);

function validateEnv() {
  const errors = [];

  if (!MONGO_URI) {
    errors.push('MONGO_URI (or MONGO_URL) is required. Set it in server/.env');
  }

  if (!JWT_SECRET) {
    errors.push('JWT_SECRET is required. Set it in server/.env');
  }

  if (isProduction && !CLIENT_URL) {
    errors.push('CLIENT_URL is required in production (your frontend URL for CORS)');
  }

  return errors;
}

module.exports = {
  NODE_ENV,
  isProduction,
  PORT,
  MONGO_URI,
  JWT_SECRET,
  CLIENT_URL,
  PRODUCTION_API_URL,
  validateEnv,
};
