require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const applicationRoutes = require('./routes/applications');

const app = express();
const PORT = process.env.PORT || 3001;

// Allow requests from the React frontend
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));

// Parse incoming JSON request bodies
app.use(express.json());

// Mount route handlers
app.use('/api/auth', authRoutes);           // POST /api/auth/login, /api/auth/register
app.use('/api/applications', applicationRoutes); // CRUD for job applications

// Health check endpoint — useful for monitoring and Docker readiness checks
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
