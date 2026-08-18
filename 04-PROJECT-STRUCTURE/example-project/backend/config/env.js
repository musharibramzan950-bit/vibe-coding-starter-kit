// Centralized env access — never read process.env scattered
// throughout the codebase; read it here and export what's needed.

module.exports = {
  port: process.env.PORT || 3000,
  allowedOrigin: process.env.ALLOWED_ORIGIN || 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL,
  nodeEnv: process.env.NODE_ENV || 'development',
};
