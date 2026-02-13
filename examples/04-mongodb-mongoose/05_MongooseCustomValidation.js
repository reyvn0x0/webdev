const mongoose = require('mongoose');

function myValidator(val) {
  return val == 'something';
}
const nameSchema = new mongoose.Schema({
  name: { type: String, validate: myValidator },
});
const Name = mongoose.model('Name', nameSchema);

const badName = new Name({ name: 'anything' });
const validationA = badName.validateSync();
Object.values(validationA.errors).map((error) => console.log(error.message));

// with a custom error message

const customVal = [myValidator, 'Ups, {PATH} does not equal "something".'];
const nameCustomSchema = new mongoose.Schema({
  name: { type: String, validate: customVal },
});
const NameCustom = mongoose.model('NameCustom', nameCustomSchema);

const badNameCustom = new NameCustom({ name: 'anything' });
const validationB = badNameCustom.validateSync();
Object.values(validationB.errors).map((error) => console.log(error.message));
