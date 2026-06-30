import React from 'react';
import styles from './Visualizer.module.css';

export default function Visualizer({ array, activeIndices, swapIndices, sortedIndices }) {
  const maxVal = Math.max(...array, 1); 
  
  return (
    <div className={styles.visualizerContainer}>
      {array.map((val, idx) => {
        let stateClass = '';
        if (swapIndices.includes(idx)) {
          stateClass = styles.swapping;
        } else if (activeIndices.includes(idx)) {
          stateClass = styles.comparing;
        } else if (sortedIndices.includes(idx)) {
          stateClass = styles.sorted;
        }

        const heightPercent = (val / maxVal) * 100;

        return (
          <div 
            key={idx}
            className={`${styles.bar} ${stateClass}`}
            style={{ 
              height: `${heightPercent}%`,
              width: `${100 / array.length}%`
            }}
          ></div>
        );
      })}
    </div>
  );
}
