const express = require('express');
const mongoose = require('mongoose');

const PORT = 3000;
const DATA = [
  { name: 'Apfel', color: 'gelb,rot' },
  { name: 'Birne', color: 'gelb,grün' },
  { name: 'Banane', color: 'gelb' },
];

const app = express();
app.use(express.urlencoded());
app.use(express.json());

const url = 'mongodb://localhost:27017/food';
mongoose
  .connect(url)
  .then(() => {
    console.log('connected to database food ...');
  });

const fruitSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    color: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const Fruit = mongoose.model('Fruit', fruitSchema);

app.post('/init-db', async (req, res) => {
  const result = await Fruit.insertMany(DATA);
  res.send(result);
});

app.get('/fruits', async (req, res) => {
  const result = await Fruit.find({});
  res.send(result);
});

app.post('/fruits', async (req, res) => {
  const result = await new Fruit({
    name: req.body.name,
    color: req.body.color,
  }).save();
  res.send(result);
});

app.get('/fruits/:id', async (req, res) => {
  const result = await Fruit.findById(req.params.id);
  res.send(result);
});

app.put('/fruits/:id', async (req, res) => {
  const result = await Fruit.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        name: req.body.name,
        color: req.body.color,
      },
    },
    { new: true }
  );
  res.send(result);
});

app.delete('/fruits/:id', async (req, res) => {
  const result = await Fruit.findByIdAndDelete(req.params.id);
  res.send(result);
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
