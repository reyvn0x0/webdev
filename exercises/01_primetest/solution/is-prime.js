exports.isPrime = (value) => {
  const squareRoot = Math.sqrt(value);

  for (let i = 2; i <= squareRoot; i++) {
    if (value % i === 0) {
      return false;
    }
  }

  return value > 1;
};
