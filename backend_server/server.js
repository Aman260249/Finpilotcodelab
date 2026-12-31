const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const transactionRoutes = require('./routes/transactionRoutes.js');
const aiRoutes = require('./routes/aiRoutes.js');
const userRoutes = require('./routes/userRoutes');

// Load env vars at the very top
dotenv.config();

const connectDB = require('./config/db.js');
const authRoutes = require('./routes/authRoutes.js');

connectDB();

const app = express();

// 1. Middlewares 
app.use(cors());
app.use(express.json());

// 2. Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);  
app.use('/api/ai', aiRoutes);
app.use('/api/users', userRoutes);

// 3. Health Check Route 
app.get('/', (req, res) => {
  res.send('FinPilot AI Backend is running!');
});

// 4. Global Error Handler )
app.use((err, req, res, next) => {
  console.error('Server Error Stack:', err.stack);
  res.status(500).json({
    message: err.message || 'Internal Server Error',
  });
});

// 5. Server Listen 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));