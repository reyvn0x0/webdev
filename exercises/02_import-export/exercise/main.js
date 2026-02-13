// TODO: change `changeMe` to destruct the imported maths module to the below functions
const changeMe = require("./maths")

console.log('5 + 3 = ', add(5, 3))
console.log('5 - 3 = ', subtract(5, 3))
console.log('5 / 3 = ', divide(5, 3))
console.log('5 * 3 = ', multiply(5, 3))
console.log('5 mod 3 = ', modulo(5, 3))
console.log('5 ** 3 = ', power(5, 3))

// ###########
// OPTIONAL TODO: change to above import to support `maths.add(5, 3)` and `maths.subtract(5, 3)`
// ###########

// console.log('### optional below ###')
// console.log('5 + 3 = ', maths.add(5, 3))
// console.log('5 - 3 = ', maths.subtract(5, 3))
// console.log('5 / 3 = ', maths.divide(5, 3))
// console.log('5 * 3 = ', maths.multiply(5, 3))
// console.log('5 mod 3 = ', maths.modulo(5, 3))
// console.log('5 ** 3 = ', maths.power(5, 3))