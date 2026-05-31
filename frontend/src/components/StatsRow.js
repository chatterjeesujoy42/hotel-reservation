import React from 'react';
import styles from './StatsRow.module.css';

export default function StatsRow({ stats, lastTime }) {
  return (
    <div className={styles.row}>
      <div className={styles.stat}>
        <div className={styles.val}>{stats.free}</div>
        <div className={styles.lbl}>Available</div>
      </div>
      <div className={styles.stat}>
        <div className={styles.val}>{stats.occupied}</div>
        <div className={styles.lbl}>Occupied</div>
      </div>
      <div className={styles.stat}>
        <div className={styles.val}>{stats.occupancyPct}%</div>
        <div className={styles.lbl}>Occupancy</div>
      </div>
      <div className={styles.stat}>
        <div className={styles.val}>{lastTime !== null ? `${lastTime} min` : '—'}</div>
        <div className={styles.lbl}>Last travel time</div>
      </div>
    </div>
  );
}
