const { isPrime } = require('./is-prime');

const args = process.argv;

if (args.length !== 3) {
  console.error(`Invalid commandline arguments length ${args.length}`);
  process.exit(1);
}

const value = args[2];

const number = parseInt(value);
if (Number.isNaN(number)) {
  console.log(`${value} is not a number`);
  process.exit(1);
}

const result = isPrime(number);

console.log(
  result ? `${value} is a prime number` : `${value} is not a prime number`
);
