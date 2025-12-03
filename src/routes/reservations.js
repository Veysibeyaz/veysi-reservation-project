
const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Reservation = require('../models/Reservation');
const auth = require('../config/authMiddleware');

// Create HOLD - basic implementation (no transaction, intentionally incomplete)
router.post('/hold', auth, async (req, res) => {
  try {
    const { eventId } = req.body;
    const userId = req.user?.id || 'anon';

    // Basic capacity check (race condition possible - TODO)
    const ev = await Event.findById(eventId);
    if (!ev) return res.status(404).json({ message: 'Event not found' });

    const remaining = ev.capacity - (ev.holdCount + ev.confirmedCount);
    if (remaining <= 0) {
      return res.status(400).json({ message: 'No remaining capacity' });
    }

    // create hold
    const hold = await Reservation.create({
      eventId,
      userId,
      status: 'HOLD',
      holdExpiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    // increment holdCount (no transaction) - TODO: make atomic
    ev.holdCount = (ev.holdCount || 0) + 1;
    await ev.save();

    res.json({ message: 'Hold created', reservationId: hold._id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Error creating hold' });
  }
});

// CONFIRM endpoint - TODO (left intentionally incomplete)
router.post('/:id/confirm', auth, async (req, res) => {
  return res.status(501).json({ message: 'Not implemented - TODO' });
});

module.exports = router;
