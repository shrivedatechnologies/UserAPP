// Set EXPO_PUBLIC_API_URL in .env (e.g. http://192.168.1.10:4000). Leave empty to run on the built-in demo data.
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');
export const WS_URL = API_URL.replace(/^http/, 'ws');
export const USE_API = API_URL.length > 0;
