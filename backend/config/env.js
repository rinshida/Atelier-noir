import dotenv from 'dotenv'
dotenv.config()

// Central place for environment settings, so the rest of the code never reads process.env directly.
export const env = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  // Set TRUST_PROXY=true when deployed behind a proxy (Render, Railway, Nginx...), so rate limiting sees real visitor IPs
  trustProxy: process.env.TRUST_PROXY === 'true',
}
