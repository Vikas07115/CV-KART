const trim = (value) => (typeof value === 'string' ? value.trim() : '');

const DEV_API_URL = trim(import.meta.env.VITE_API_URL) || 'http://localhost:8080/api';
const PROD_API_URL =
  trim(import.meta.env.VITE_API_URL_PRODUCTION) ||
  'https://resume-builder-zkad.onrender.com/api';

/** API base URL — localhost in dev, production URL when built for production */
export const BASE_URL = import.meta.env.DEV ? DEV_API_URL : PROD_API_URL;

export const IS_DEV = import.meta.env.DEV;
