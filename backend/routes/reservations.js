const express = require('express');
const router = express.Router();
const { getAllRooms, getRoomsForFloor, findBestRooms } = require('../src/hotelLogic');

// In-memory hotel state (resets on server restart)
let hotelState = getAllRooms();

// GET /api/rooms - return current hotel state
router.get('/rooms', (req, res) => {
  const floors = [];
  for (let f = 10; f >= 1; f--) {
    const roomIds = getRoomsForFloor(f);
    floors.push({
      floor: f,
      rooms: roomIds.map(id => hotelState[id]),
    });
  }
  const all = Object.values(hotelState);
  const occupied = all.filter(r => r.status !== 'free').length;
  res.json({
    floors,
    stats: {
      total: all.length,
      occupied,
      free: all.length - occupied,
      occupancyPct: Math.round((occupied / all.length) * 100),
    },
  });
});

// POST /api/book - book n rooms optimally
router.post('/book', (req, res) => {
  const { count } = req.body;
  if (!count || count < 1 || count > 5) {
    return res.status(400).json({ error: 'Room count must be between 1 and 5.' });
  }

  const result = findBestRooms(count, hotelState);
  if (!result) {
    const freeCount = Object.values(hotelState).filter(r => r.status === 'free').length;
    return res.status(409).json({ error: `Only ${freeCount} room(s) available. Cannot book ${count}.` });
  }

  result.rooms.forEach(id => {
    hotelState[id] = { ...hotelState[id], status: 'booked' };
  });

  const floors = [...new Set(result.rooms.map(id => hotelState[id].floor))].sort((a, b) => a - b);

  res.json({
    bookedRooms: result.rooms.sort((a, b) => a - b),
    travelTime: result.time,
    floors,
    message: `Booked ${count} room(s) on Floor(s) ${floors.join(', ')}: ${result.rooms.sort((a, b) => a - b).join(', ')}. Travel time: ${result.time} min.`,
  });
});

// POST /api/random - randomly occupy rooms
router.post('/random', (req, res) => {
  hotelState = getAllRooms();
  const all = Object.keys(hotelState).map(Number);
  const count = Math.floor(all.length * (0.3 + Math.random() * 0.4));
  const shuffled = all.sort(() => Math.random() - 0.5);
  shuffled.slice(0, count).forEach(id => {
    hotelState[id] = { ...hotelState[id], status: 'occupied' };
  });
  res.json({
    message: `Random occupancy set: ${count} rooms occupied.`,
    occupied: count,
    free: all.length - count,
  });
});

// POST /api/reset - reset all rooms
router.post('/reset', (req, res) => {
  hotelState = getAllRooms();
  res.json({ message: 'All rooms reset successfully.' });
});

module.exports = router;
