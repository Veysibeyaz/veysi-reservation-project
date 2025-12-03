
const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  userId: { type: String },
  status: { type: String, enum: ['HOLD','CONFIRMED'], default: 'HOLD' },
  holdExpiresAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
