import React, { useState } from 'react';
import styles from './Controls.module.css';

export default function Controls({ onBook, onRandom, onReset, disabled }) {
  const [count, setCount] = useState(2);

  const handleBook = () => {
    const n = parseInt(count, 10);
    if (isNaN(n) || n < 1 || n > 5) return;
    onBook(n);
  };

  return (
    <div className={styles.controls}>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="roomCount">Rooms</label>
        <input
          id="roomCount"
          className={styles.input}
          type="number"
          min={1}
          max={5}
          value={count}
          onChange={e => setCount(e.target.value)}
          disabled={disabled}
        />
        <span className={styles.hint}>1 – 5</span>
      </div>
      <button className={`${styles.btn} ${styles.primary}`} onClick={handleBook} disabled={disabled}>
        Book Rooms
      </button>
      <button className={`${styles.btn} ${styles.secondary}`} onClick={onRandom} disabled={disabled}>
        Random Occupancy
      </button>
      <button className={`${styles.btn} ${styles.danger}`} onClick={onReset} disabled={disabled}>
        Reset All
      </button>
    </div>
  );
}
