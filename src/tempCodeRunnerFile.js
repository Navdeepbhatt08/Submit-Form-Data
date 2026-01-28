function findIndex() {
  let output = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] + arr[i + 1] === 30) {
      output = [i, i + 1];
    }
  }
  return output;
}

console.log(findIndex());
