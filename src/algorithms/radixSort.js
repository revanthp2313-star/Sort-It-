export function getRadixSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const arr = array.slice();
  
  let max = Math.max(...arr);
  
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    countSortForRadix(arr, exp, animations);
  }
  
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'SORTED', idx: i });
  }
  
  return animations;
}

function countSortForRadix(arr, exp, animations) {
  let output = new Array(arr.length).fill(0);
  let count = new Array(10).fill(0);
  
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'COMPARE', idx1: i, idx2: i });
    count[Math.floor(arr[i] / exp) % 10]++;
  }
  
  for (let i = 1; i < 10; i++) {
    count[i] += count[i - 1];
  }
  
  for (let i = arr.length - 1; i >= 0; i--) {
    animations.push({ type: 'COMPARE', idx1: i, idx2: i });
    let digit = Math.floor(arr[i] / exp) % 10;
    output[count[digit] - 1] = arr[i];
    count[digit]--;
  }
  
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'OVERWRITE', idx: i, val: output[i] });
    arr[i] = output[i];
  }
}
