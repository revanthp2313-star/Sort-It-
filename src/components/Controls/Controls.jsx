import React from 'react';
import styles from './Controls.module.css';

export default function Controls({
  algorithm, setAlgorithm,
  arraySize, setArraySize,
  speed, setSpeed,
  isSorting, isPaused,
  onPlay, onPause, onStop,
  algorithms
}) {
  return (
    <div className={styles.controlsContainer}>
      <div className={styles.topRow}>
        <div className={styles.selectGroup}>
          <select 
            value={algorithm} 
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={isSorting && !isPaused}
            className={styles.select}
          >
            {algorithms.map(alg => (
              <option key={alg} value={alg}>{alg}</option>
            ))}
          </select>
        </div>
        
        <div className={styles.buttonGroup}>
          <button 
            className={`${styles.btn} ${!isSorting || isPaused ? styles.primary : ''}`} 
            onClick={onPlay}
            disabled={isSorting && !isPaused}
          >
            {isPaused ? 'Resume' : 'Play'}
          </button>
          <button 
            className={styles.btn} 
            onClick={onPause}
            disabled={!isSorting || isPaused}
          >
            Pause
          </button>
          <button 
            className={styles.btn} 
            onClick={onStop}
            disabled={isSorting && !isPaused}
          >
            New Array
          </button>
        </div>
      </div>
      
      <div className={styles.sliders}>
        <div className={styles.sliderGroup}>
          <label>Array Size: {arraySize}</label>
          <input 
            type="range" 
            min="10" 
            max="200" 
            value={arraySize} 
            onChange={(e) => setArraySize(Number(e.target.value))}
            disabled={isSorting && !isPaused}
          />
        </div>
        <div className={styles.sliderGroup}>
          <label>Speed: {speed}</label>
          <input 
            type="range" 
            min="1" 
            max="100" 
            value={speed} 
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}
