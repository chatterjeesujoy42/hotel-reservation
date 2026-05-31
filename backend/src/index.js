const express = require('express');
const cors = require('cors');
const reservationRoutes = require('../routes/reservations');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', reservationRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Hotel Reservation API running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
