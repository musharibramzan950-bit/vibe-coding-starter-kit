// Entry point — wires config, middleware, and routes together.
// Keep this file thin. Logic belongs in controllers/, not here.

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const contactRoutes = require('./routes/contact.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Security middleware (see ../../03-SECURITY/SECURITY_PROMPT.md) ---
app.use(helmet()); // sets security headers (CSP, X-Frame-Options, etc.)
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || 'http://localhost:3000' }));
app.use(express.json({ limit: '100kb' })); // cap body size

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,                  // limit each IP
});
app.use('/api/', limiter);

// --- Static frontend (if serving from the same server) ---
app.use(express.static('../frontend'));

// --- Routes ---
app.use('/api/contact', contactRoutes);

// --- Error handler (must be last) ---
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
