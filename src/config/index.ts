import { config as loadEnvironment } from 'dotenv';

const stages = ['development', 'test', 'production']
const environment = process.env.NODE_ENV || 'development';
if (!stages.includes(environment)) {
  throw new Error('Env should be one of development, test, or production');
}


loadEnvironment({ override: false });
loadEnvironment({ path: `.env.${environment}`, override: false });

const config = Object.freeze({
  port: process.env.PORT || 3000,
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.football-data.org/v4',
  apiTimeoutMs: 10000,
  apiKey: process.env.API_KEY?.trim() || undefined,
  googleClientId: process.env.GOOGLE_CLIENT_ID?.trim() || undefined,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET?.trim() || undefined,
  sessionSecret: process.env.SESSION_SECRET?.trim() || undefined,
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  backendOrigin: process.env.BACKEND_ORIGIN || `http://localhost:${process.env.PORT || 3000}`,
  nodeEnv: environment,
});

export default config;