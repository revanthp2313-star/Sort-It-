export function getQuickSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const arr = array.slice();
  quickSortHelper(arr, 0, arr.length - 1, animations);
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'SORTED', idx: i });
  }
  return animations;
}

function quickSortHelper(arr, start, end, animations) {
  if (start < end) {
    let pivotIndex = partition(arr, start, end, animations);
    quickSortHelper(arr, start, pivotIndex - 1, animations);
    quickSortHelper(arr, pivotIndex + 1, end, animations);
  }
}

function partition(arr, start, end, animations) {
  let pivotValue = arr[end];
  let pivotIndex = start;
  for (let i = start; i < end; i++) {
    animations.push({ type: 'COMPARE', idx1: i, idx2: end });
    if (arr[i] < pivotValue) {
      if (i !== pivotIndex) {
        animations.push({ type: 'SWAP', idx1: i, idx2: pivotIndex, val1: arr[pivotIndex], val2: arr[i] });
        let temp = arr[i];
        arr[i] = arr[pivotIndex];
        arr[pivotIndex] = temp;
      }
      pivotIndex++;
    }
  }
  if (pivotIndex !== end) {
    animations.push({ type: 'SWAP', idx1: pivotIndex, idx2: end, val1: arr[end], val2: arr[pivotIndex] });
    let temp = arr[pivotIndex];
    arr[pivotIndex] = arr[end];
    arr[end] = temp;
  }
  return pivotIndex;
}
