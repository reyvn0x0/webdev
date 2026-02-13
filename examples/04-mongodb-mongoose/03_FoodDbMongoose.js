const express = require('express');
const fs = require('fs').promises;
const { join } = require('path');

const mongoose = require('mongoose');

const IMAGE_PATH = join(__dirname, 'images');

const fruitSchema = new mongoose.Schema(
  {
  name: { type: String, required: true },
  color: { type: String, required: true },
  img: { data: Buffer, contentType: String },
 });
const Fruit = mongoose.model('Fruit', fruitSchema);

const url = 'mongodb://localhost:27017/food_mongoose';
mongoose
  .connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('connected to database food_mongoose ...');
  });

const app = express();
app.use(express.urlencoded());
app.use(express.json());
app.set('view engine', 'ejs');

app.post('/initialize-db', async (req, res, next) => {
  try {
    const fruits = [
      { name: 'Apfel', color: 'gelb,rot' },
      { name: 'Birne', color: 'gelb,grün' },
      { name: 'Kiwi', color: 'grün' },
      { name: 'Banane', color: 'gelb' },
      { name: 'Pfirsich', color: 'gelb,rot' },
      { name: 'Aprikose', color: 'orange,rot' },
      { name: 'Mango', color: 'gelb,orange' },
      { name: 'Wassermelone', color: 'rot' },
      { name: 'Honigmelone', color: 'gelb,grün' },
    ];

    for (const fruit of fruits) {
      const path = join(IMAGE_PATH, `${fruit.name}.png`);
      try {
        const data = await fs.readFile(path);
        fruit.img = { data, contentType: 'image/png' };
      } catch (err) {
        console.log(`No image for ${fruit.name} found.`);
      }
    }

    await Fruit.deleteMany();
    await Fruit.insertMany(fruits);

    res.send(`Database cleared, fruits inserted`);
  } catch (err) {
    next(err);
  }
});

app.get('/example-list/fruits', async (req, res, next) => {
  try {
    const fruits = await Fruit.find();
    res.send(fruits);
  } catch (err) {
    next(err);
  }
});

app.get('/example-image/fruits/:name', async (req, res, next) => {
  try {
    const { name } = req.params;
    const fruit = await Fruit.findOne({ name });
    if (fruit === null) {
      res.status(400).send('Not found');
    } else {
      res.render('Image', { fruit });
    }
  } catch (err) {
    next(err);
  }
});

app.get('/example-find-one/fruits/:name', async (req, res, next) => {
  try {
    const { name } = req.params;
    const fruit = await Fruit.findOne({ name: { $regex: name } });
    if (fruit === null) {
      res.status(400).send('Not found');
    } else {
      res.send(fruit);
    }
  } catch (err) {
    next(err);
  }
});

app.get('/example-color/fruits', async (req, res, next) => {
  try {
    const { color } = req.query;
    const fruits = await Fruit.find({ color: { $regex: color } });
    res.send(fruits.map((o) => ({ name: o.name, color: o.color })));
  } catch (err) {
    next(err);
  }
});

app.post('/example-create/fruits', async (req, res, next) => {
  try {
    const { name, color } = req.body;

    const doc = await Fruit.findOne({ name });
    if (doc) {
      res.status(400).send('fruit found, delete first ...');
      return;
    }

    const fruit = new Fruit({ name, color });

    const path = join(IMAGE_PATH, `${name}.png`);
    try {
      fruit.img.data = await fs.readFile(path);
      fruit.img.contentType = 'image/png';
    } catch (err) {
      console.log(`No image for ${name} found.`);
    }

    await fruit.save();
    res.send(`${name} inserted ...`);
  } catch (err) {
    next(err);
  }
});

app.delete('/example-delete-many/fruits/:name', async (req, res, next) => {
  try {
    const { name } = req.params;
    const result = await Fruit.deleteMany({ name: { $regex: name } });
    res.send(`${result.deletedCount} Fruit(s) deleted.`);
  } catch (err) {
    next(err);
  }
});

app.get('/example-group-by-color/fruits/:color', async (req, res, next) => {
  try {
    const { color } = req.params;
    const result = await Fruit.aggregate([
      {
        $match: { color: { $regex: color } }, // WHERE in sql
      },
      {
        // GROUP BY in sql
        $group: {
          _id: '$color',
          count: { $sum: 1 }, // Zählen der Instanzen mit identischer Farbe (es wird stets 1 akkumuliert)
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.send(result);
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).send('404: Not found');
});

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
  console.error(err);
});

app.listen(3000);
console.log('Server running at http://127.0.0.1:3000/');
