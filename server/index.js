const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { PORT, CLIENT_URL, isProduction, validateEnv } = require('./config/env');
const authRoutes = require('./routes/auth.route');
const userRoutes = require('./routes/user.route');
const resumeRoutes = require('./routes/resume.route');

const envErrors = validateEnv();
if (envErrors.length > 0) {
  console.error('\n[Server] Missing required environment variables:\n');
  envErrors.forEach((msg) => console.error(`  - ${msg}`));
  console.error('\nCopy server/.env.example to server/.env and fill in the values.\n');
  process.exit(1);
}

const app = express();

const allowedOrigins = [
  CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      console.warn(`[CORS] Blocked origin: ${origin}`);
      callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, env: isProduction ? 'production' : 'development' });
});

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/data', resumeRoutes);

app.use((err, req, res, next) => {
  if (err.message?.startsWith('CORS blocked')) {
    return res.status(403).json({ message: err.message });
  }
  console.error(err.stack);
  return res.status(500).json({ message: 'Internal server error' });
});

const startServer = async () => {
  const connected = await connectDB();
  if (!connected) {
    console.error('[Server] Exiting because database connection failed.');
    process.exit(1);
  }

  app.listen(PORT, () => {
    const localUrl = `http://localhost:${PORT}`;
    console.log(`[Server] Running in ${isProduction ? 'production' : 'development'} mode`);
    console.log(`[Server] API available at ${localUrl}/api`);
    if (!isProduction) {
      console.log(`[Server] Health check: ${localUrl}/api/health`);
    }
  });
};

startServer();
