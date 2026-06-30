import React, { useState, useEffect, useRef, useCallback } from 'react';
import Visualizer from './components/Visualizer/Visualizer';
import Controls from './components/Controls/Controls';
import Statistics from './components/Statistics/Statistics';

import { getBubbleSortAnimations } from './algorithms/bubbleSort';
import { getMergeSortAnimations } from './algorithms/mergeSort';
import { getQuickSortAnimations } from './algorithms/quickSort';
import { getHeapSortAnimations } from './algorithms/heapSort';
import { getCountingSortAnimations } from './algorithms/countingSort';
import { getRadixSortAnimations } from './algorithms/radixSort';

import styles from './App.module.css';

const ALGORITHMS = {
  'Bubble Sort': getBubbleSortAnimations,
  'Merge Sort': getMergeSortAnimations,
  'Quick Sort': getQuickSortAnimations,
  'Heap Sort': getHeapSortAnimations,
  'Counting Sort': getCountingSortAnimations,
  'Radix Sort': getRadixSortAnimations,
};

function App() {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(50);
  const [speed, setSpeed] = useState(50); 
  const [algorithm, setAlgorithm] = useState('Bubble Sort');
  
  const [isSorting, setIsSorting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const [activeIndices, setActiveIndices] = useState([]);
  const [swapIndices, setSwapIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0, access: 0, time: 0, cpuTime: 0 });

  const animationQueueRef = useRef([]);
  const timeoutRef = useRef(null);
  const startTimeRef = useRef(0);
  const timeElapsedRef = useRef(0);
  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const generateArray = useCallback(() => {
    if (isSorting && !isPaused) return; 
    const newArr = [];
    for (let i = 0; i < arraySize; i++) {
      newArr.push(Math.floor(Math.random() * 500) + 20);
    }
    setArray(newArr);
    resetState();
  }, [arraySize, isSorting, isPaused]);

  useEffect(() => {
    generateArray();
  }, [arraySize]);

  const resetState = () => {
    setActiveIndices([]);
    setSwapIndices([]);
    setSortedIndices([]);
    setStats({ comparisons: 0, swaps: 0, access: 0, time: 0, cpuTime: 0 });
    setIsSorting(false);
    setIsPaused(false);
    animationQueueRef.current = [];
    clearTimeout(timeoutRef.current);
    timeElapsedRef.current = 0;
  };

  const handlePlay = () => {
    if (isSorting && !isPaused) return;

    if (!isSorting) {
      resetState();
      const sortFn = ALGORITHMS[algorithm];
      if (sortFn) {
        const startCpu = performance.now();
        animationQueueRef.current = sortFn(array);
        const endCpu = performance.now();
        setStats(prev => ({ ...prev, cpuTime: (endCpu - startCpu).toFixed(2) }));
      }
      setIsSorting(true);
      setIsPaused(false);
      startTimeRef.current = performance.now();
      processQueue();
    } else if (isPaused) {
      setIsPaused(false);
      startTimeRef.current = performance.now() - timeElapsedRef.current;
      processQueue();
    }
  };

  const handlePause = () => {
    if (!isSorting || isPaused) return;
    setIsPaused(true);
    clearTimeout(timeoutRef.current);
    timeElapsedRef.current = performance.now() - startTimeRef.current;
  };

  const handleStop = () => {
    generateArray();
  };

  const processQueue = () => {
    if (isPausedRef.current) return;
    
    if (animationQueueRef.current.length === 0) {
      setIsSorting(false);
      setIsPaused(false);
      setActiveIndices([]);
      setSwapIndices([]);
      setSortedIndices(Array.from({length: array.length}, (_, i) => i));
      return;
    }

    const anim = animationQueueRef.current.shift();
    
    setStats(prev => {
      let newStats = { ...prev };
      if (anim.type === 'COMPARE') {
        newStats.comparisons += 1;
        newStats.access += 2;
      } else if (anim.type === 'SWAP') {
        newStats.swaps += 1;
        newStats.access += 4;
      } else if (anim.type === 'OVERWRITE') {
        newStats.access += 1;
      }
      newStats.time = Math.floor(performance.now() - startTimeRef.current);
      return newStats;
    });

    if (anim.type === 'COMPARE') {
      setActiveIndices([anim.idx1, anim.idx2]);
      setSwapIndices([]);
    } else if (anim.type === 'SWAP') {
      setActiveIndices([]);
      setSwapIndices([anim.idx1, anim.idx2]);
      setArray(prev => {
        const newArr = [...prev];
        newArr[anim.idx1] = anim.val1;
        newArr[anim.idx2] = anim.val2;
        return newArr;
      });
    } else if (anim.type === 'OVERWRITE') {
      setActiveIndices([anim.idx]);
      setSwapIndices([]);
      setArray(prev => {
        const newArr = [...prev];
        newArr[anim.idx] = anim.val;
        return newArr;
      });
    } else if (anim.type === 'SORTED') {
      setSortedIndices(prev => [...new Set([...prev, anim.idx])]);
      setActiveIndices([]);
      setSwapIndices([]);
    }

    const calculatedDelay = speed === 100 ? 0 : Math.max(1, Math.floor(1000 / Math.pow(speed, 1.3)));
    
    timeoutRef.current = setTimeout(processQueue, calculatedDelay);
  };

  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        <h1>Sort It!!</h1>
      </header>
      
      <div className={styles.mainContent}>
        <div className={styles.topPanel}>
          <Controls 
            algorithm={algorithm}
            setAlgorithm={setAlgorithm}
            arraySize={arraySize}
            setArraySize={setArraySize}
            speed={speed}
            setSpeed={setSpeed}
            isSorting={isSorting}
            isPaused={isPaused}
            onPlay={handlePlay}
            onPause={handlePause}
            onStop={handleStop}
            algorithms={Object.keys(ALGORITHMS)}
          />
          <Statistics stats={stats} />
        </div>
        
        <Visualizer 
          array={array}
          activeIndices={activeIndices}
          swapIndices={swapIndices}
          sortedIndices={sortedIndices}
        />
      </div>
    </div>
  );
}

export default App;
