# Sort It!!

An interactive sorting algorithm visualizer built with React, Vite, and Vanilla CSS. 

## Features

- **6 Algorithms Supported**: Bubble Sort, Merge Sort, Quick Sort, Heap Sort, Counting Sort, and Radix Sort.
- **Custom Animation Engine**: Uses an instruction queue and recursive timeouts to seamlessly render mathematical sorting steps into DOM animations without dropping frames.
- **Playback Controls**: 
  - Dynamically adjustable array sizes (10 to 200 elements).
  - Real-time speed manipulation (change the playback speed mid-sort!).
  - Full Pause and Resume functionality.
- **Performance Tracking Dashboard**:
  - Live metric counters for Comparisons, Swaps, and Array Accesses.
  - **CPU Time (ms)**: Measures the raw micro-execution time of the background sorting algorithm.
  - **Visual Time (ms)**: Measures the total duration of the animation playback on the screen.
- **Sleek Aesthetic**: Clean, responsive white-themed UI built without any component libraries.

## Getting Started

To run this project locally:

1. Clone this repository.
2. Ensure you have Node.js installed.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the Vite development server.
5. Open the provided `localhost` link in your browser.

## Built With

- React (Hooks)
- Vite
- Vanilla CSS (CSS Modules)
