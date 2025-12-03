
const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username !== 'admin' || password !== 'admin123') {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: 'admin-1', role: 'admin', username: 'admin' }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '8h' });
  res.json({ token });
});

module.exports = router;
