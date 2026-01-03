  require('dotenv').config();
  const express = require('express');
  const mongoose = require('mongoose');
  const cors = require('cors');
  const courseRouter = require('./routes/courseRouter');

  const app = express();
  const PORT = process.env.PORT || 5000;
  const MONGO_URI = process.env.MONGO_URI;

  app.use(cors());
  app.use(express.json());

  mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch((err) => console.log('MongoDB connection error:', err));

  app.use('/api/courses', courseRouter);

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
