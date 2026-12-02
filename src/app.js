const express = require('express');
const path = require('path');
const { validateBooking } = require('./validate');

function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  let bookings = [];
  let nextId = 1;

  // See all bookings
  app.get('/api/bookings', (req, res) => res.json(bookings));

  // Make a booking
  app.post('/api/bookings', (req, res) => {
    const errors = validateBooking(req.body || {});
    if (errors.length) return res.status(400).json({ errors });
    const date = new Date(req.body.date).toISOString();
    if (bookings.some(b => b.date === date))
      return res.status(409).json({ errors: ['That time is already booked'] });
    const booking = { id: nextId++, name: req.body.name.trim(), date };
    bookings.push(booking);
    res.status(201).json(booking);
  });

  // Cancel a booking
  app.delete('/api/bookings/:id', (req, res) => {
    const id = Number(req.params.id);
    const before = bookings.length;
    bookings = bookings.filter(b => b.id !== id);
    if (bookings.length === before)
      return res.status(404).json({ errors: ['Booking not found'] });
    res.status(204).end();
  });

  return app;
}
module.exports = { createApp };