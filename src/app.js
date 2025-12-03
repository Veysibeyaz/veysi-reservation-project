
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const reservationRoutes = require('./routes/reservations');

const app = express();
app.use(bodyParser.json());

// connect mongo
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/reservation_case';
mongoose.connect(MONGO_URI, { })
  .then(() => console.log('Mongo connected'))
  .catch(err => console.error('Mongo connection error', err));

// routes
app.use('/auth', authRoutes);
app.use('/events', eventRoutes);
app.use('/reservations', reservationRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server started on', PORT));
