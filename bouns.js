var findKthPositive = function (arr, k) {
  let num = 1;
  let j = 0;
  for (let ele of arr) {
    while (ele !== num) {
      j++;
      if (j === k) return num;
      num++;
    }

    if (num === ele) {
      num++;
    }
  }

  while (++j < k) {
    num++;
  }

  return num;
};

// o(n)
