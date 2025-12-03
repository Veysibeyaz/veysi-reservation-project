
const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const auth = require('../config/authMiddleware');

// create event (admin)
router.post('/', auth, async (req, res) => {
  try {
    const { title, capacity, startDate, endDate, isActive } = req.body;
    const ev = await Event.create({ title, capacity, startDate, endDate, isActive });
    res.json(ev);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Error creating event' });
  }
});

// get event detail
router.get('/:id', async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id).lean();
    if (!ev) return res.status(404).json({ message: 'Not found' });

    const remainingCapacity = ev.capacity - (ev.holdCount + ev.confirmedCount || 0);

    res.json({
      ...ev,
      remainingCapacity
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Error fetching event' });
  }
});

module.exports = router;
