import React from 'react';
import styles from './Statistics.module.css';

export default function Statistics({ stats }) {
  return (
    <div className={styles.statsContainer}>
      <div className={styles.statBox}>
        <span className={styles.label}>Comparisons</span>
        <span className={styles.value}>{stats.comparisons}</span>
      </div>
      <div className={styles.statBox}>
        <span className={styles.label}>Swaps</span>
        <span className={styles.value}>{stats.swaps}</span>
      </div>
      <div className={styles.statBox}>
        <span className={styles.label}>Array Access</span>
        <span className={styles.value}>{stats.access}</span>
      </div>
      <div className={styles.statBox}>
        <span className={styles.label}>CPU Time (ms)</span>
        <span className={styles.value}>{stats.cpuTime}</span>
      </div>
      <div className={styles.statBox}>
        <span className={styles.label}>Visual Time (ms)</span>
        <span className={styles.value}>{stats.time}</span>
      </div>
    </div>
  );
}
