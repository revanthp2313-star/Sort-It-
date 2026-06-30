export function getHeapSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const arr = array.slice();
  
  let n = arr.length;
  
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i, animations);
  }
  
  for (let i = n - 1; i > 0; i--) {
    animations.push({ type: 'SWAP', idx1: 0, idx2: i, val1: arr[i], val2: arr[0] });
    let temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    animations.push({ type: 'SORTED', idx: i });
    heapify(arr, i, 0, animations);
  }
  animations.push({ type: 'SORTED', idx: 0 });
  return animations;
}

function heapify(arr, n, i, animations) {
  let largest = i;
  let l = 2 * i + 1;
  let r = 2 * i + 2;
  
  if (l < n) {
    animations.push({ type: 'COMPARE', idx1: l, idx2: largest });
    if (arr[l] > arr[largest]) largest = l;
  }
  
  if (r < n) {
    animations.push({ type: 'COMPARE', idx1: r, idx2: largest });
    if (arr[r] > arr[largest]) largest = r;
  }
  
  if (largest !== i) {
    animations.push({ type: 'SWAP', idx1: i, idx2: largest, val1: arr[largest], val2: arr[i] });
    let swap = arr[i];
    arr[i] = arr[largest];
    arr[largest] = swap;
    heapify(arr, n, largest, animations);
  }
}
