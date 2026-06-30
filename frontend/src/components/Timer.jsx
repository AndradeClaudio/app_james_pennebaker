import React from 'react';
import styles from './Timer.module.css';

export default function Timer({ timeLeft, isActive }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className={`${styles.timerContainer} ${isActive ? '' : styles.faded}`}>
      <span className={styles.time}>{formattedTime}</span>
    </div>
  );
}
