export function getBubbleSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const arr = array.slice();
  
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      animations.push({ type: 'COMPARE', idx1: j, idx2: j + 1 });
      if (arr[j] > arr[j + 1]) {
        animations.push({ type: 'SWAP', idx1: j, idx2: j + 1, val1: arr[j+1], val2: arr[j] });
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
    animations.push({ type: 'SORTED', idx: arr.length - 1 - i });
  }
  animations.push({ type: 'SORTED', idx: 0 });
  return animations;
}
