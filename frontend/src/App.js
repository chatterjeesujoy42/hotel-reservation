import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import HotelGrid from './components/HotelGrid';
import Controls from './components/Controls';
import StatusBar from './components/StatusBar';
import StatsRow from './components/StatsRow';
import styles from './App.module.css';

const API = process.env.REACT_APP_API_URL || '';

export default function App() {
  const [hotelData, setHotelData] = useState(null);
  const [lastBooked, setLastBooked] = useState([]);
  const [status, setStatus] = useState({ message: 'Enter number of rooms (1–5) and click Book Rooms.', type: 'info' });
  const [lastTime, setLastTime] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRooms = useCallback(async () => {
    try {
      const { data } = await axios.get(`${API}/api/rooms`);
      setHotelData(data);
    } catch {
      setStatus({ message: 'Could not connect to server. Make sure the backend is running.', type: 'error' });
    }
  }, []);

  useEffect(() => { fetchRooms(); }, [fetchRooms]);

  const bookRooms = async (count) => {
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/api/book`, { count });
      setLastBooked(data.bookedRooms);
      setLastTime(data.travelTime);
      setStatus({ message: data.message, type: 'success' });
      await fetchRooms();
    } catch (err) {
      const msg = err.response?.data?.error || 'Booking failed.';
      setStatus({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const randomOccupancy = async () => {
    setLoading(true);
    setLastBooked([]);
    setLastTime(null);
    try {
      const { data } = await axios.post(`${API}/api/random`);
      setStatus({ message: data.message, type: 'info' });
      await fetchRooms();
    } catch {
      setStatus({ message: 'Failed to generate random occupancy.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const resetAll = async () => {
    setLoading(true);
    setLastBooked([]);
    setLastTime(null);
    try {
      const { data } = await axios.post(`${API}/api/reset`);
      setStatus({ message: data.message, type: 'info' });
      await fetchRooms();
    } catch {
      setStatus({ message: 'Failed to reset rooms.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Hotel Reservation</h1>
        <p className={styles.subtitle}>97 rooms · 10 floors · optimal allocation</p>
      </header>

      <Controls onBook={bookRooms} onRandom={randomOccupancy} onReset={resetAll} disabled={loading} />

      {hotelData && (
        <>
          <HotelGrid floors={hotelData.floors} lastBooked={lastBooked} />
          <StatsRow stats={hotelData.stats} lastTime={lastTime} />
        </>
      )}

      <StatusBar message={status.message} type={status.type} />

      <footer className={styles.legend}>
        {[
          { cls: 'free', label: 'Available' },
          { cls: 'occupied', label: 'Pre-occupied' },
          { cls: 'booked', label: 'Previously booked' },
          { cls: 'justBooked', label: 'Just booked' },
        ].map(({ cls, label }) => (
          <div key={cls} className={styles.legItem}>
            <span className={`${styles.legDot} ${styles[cls]}`} />
            {label}
          </div>
        ))}
      </footer>
    </div>
  );
}
