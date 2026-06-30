export function getCountingSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const arr = array.slice();
  
  let max = Math.max(...arr);
  let min = Math.min(...arr);
  let range = max - min + 1;
  let count = new Array(range).fill(0);
  let output = new Array(arr.length).fill(0);
  
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'COMPARE', idx1: i, idx2: i });
    count[arr[i] - min]++;
  }
  
  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1];
  }
  
  for (let i = arr.length - 1; i >= 0; i--) {
    animations.push({ type: 'COMPARE', idx1: i, idx2: i });
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }
  
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'OVERWRITE', idx: i, val: output[i] });
    animations.push({ type: 'SORTED', idx: i });
    arr[i] = output[i];
  }
  
  return animations;
}
