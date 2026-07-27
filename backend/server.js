const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middlewares
app.use(cors()); // Allow cross-origin requests from React frontend
app.use(express.json()); // Body parser

// Mount routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/hackathons', require('./routes/hackathonRoutes'));
app.use('/api/teams', require('./routes/teamRoutes'));
app.use('/api/submissions', require('./routes/submissionRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));


// Root Endpoint for checking API health
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the HackVerse REST API' });
});

// Fallback for invalid routes (404)
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Not Found - Route ${req.originalUrl} does not exist`
  });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Server Internal Error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
