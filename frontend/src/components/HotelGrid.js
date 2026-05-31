import React from 'react';
import styles from './HotelGrid.module.css';

function getRoomClass(room, lastBooked) {
  if (lastBooked.includes(room.id)) return styles.justBooked;
  if (room.status === 'booked') return styles.booked;
  if (room.status === 'occupied') return styles.occupied;
  return styles.free;
}

export default function HotelGrid({ floors, lastBooked }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.liftCol}>
        <span className={styles.liftLabel}>Lift</span>
        {floors.map(({ floor }) => (
          <div key={floor} className={styles.liftCell}>▲</div>
        ))}
      </div>

      <div className={styles.floorsCol}>
        {floors.map(({ floor, rooms }) => (
          <div key={floor} className={styles.floorRow}>
            <span className={styles.floorLabel}>
              {floor === 10 ? 'F10' : `F${floor}`}
            </span>
            <div className={styles.roomsGrid}>
              {rooms.map(room => (
                <div
                  key={room.id}
                  className={`${styles.room} ${getRoomClass(room, lastBooked)}`}
                  title={`Room ${room.id} — ${room.status}`}
                >
                  <span className={styles.roomNum}>{room.id}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
