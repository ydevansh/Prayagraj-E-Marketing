import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import { flushPendingInquiries } from './utils/inquiryQueue.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Prayagraj E-Marketing API',
  });
});

// API test route
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Prayagraj E-Marketing API is running successfully',
  });
});

// Enquiry routes
app.use('/api/inquiries', inquiryRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// Basic error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Failed to start server on port ${PORT}: ${error.message}`);
    process.exit(1);
  }
  console.log(`Server running on port ${PORT}`);
  flushPendingInquiries().catch((flushError) => {
    console.error('Failed to flush pending enquiry queue:', flushError.message);
  });
});
