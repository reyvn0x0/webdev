const mongoose = require('mongoose');

const breakfastSchema = new mongoose.Schema({
  eggs: {
    type: Number,
    min: [6, 'Too few eggs'],
    max: 12,
  },
  bacon: {
    type: Number,
    required: [true, 'Why no bacon?'],
  },
  drink: {
    type: String,
    enum: ['Coffee', 'Tea'],
    required: function () {
      return this.bacon > 3;
    },
  },
});
const Breakfast = mongoose.model('Breakfast', breakfastSchema);

const badBreakfast = new Breakfast({
  eggs: 2,
  bacon: 0,
  drink: 'Milk',
});

const validationA = badBreakfast.validateSync();
Object.values(validationA.errors).map((error) => console.log(error.message));
console.log('-------------------------------------');

badBreakfast.bacon = 5;
badBreakfast.drink = null;

const validationB = badBreakfast.validateSync();
Object.values(validationB.errors).map((error) => console.log(error.message));
console.log('-------------------------------------');

badBreakfast.bacon = null;

const validationC = badBreakfast.validateSync();
Object.values(validationC.errors).map((error) => console.log(error.message));
