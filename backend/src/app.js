// src/app.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes
import userRoutes from './routes/user.js';
import roleRoutes from './routes/roleRoutes.js';
import authRoutes from "./routes/authRoutes.js";
import logRoute from "./routes/logRoute.js";
import companyRoutes from './routes/companyRoutes.js';
import plantRoutes from "./routes/plantRoutes.js";

import  verifyToken  from "../src/middlewares/authMiddleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/roles',verifyToken, roleRoutes);
app.use('/api/company',verifyToken, companyRoutes);
app.use("/api/plants", verifyToken, plantRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/log", logRoute);


// Test route
app.get('/', (req, res) => {
  res.send('BookEasy Backend Running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
