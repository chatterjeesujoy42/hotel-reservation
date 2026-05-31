import React from 'react';
import styles from './StatusBar.module.css';

export default function StatusBar({ message, type }) {
  const cls = {
    success: styles.success,
    error: styles.error,
    info: styles.info,
  }[type] || styles.info;

  return (
    <div className={`${styles.bar} ${cls}`}>
      {message}
    </div>
  );
}
