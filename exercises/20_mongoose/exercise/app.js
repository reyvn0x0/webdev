const express = require('express');
const mongoose = require('mongoose');
const { Category, Product, Rating } = require('./models.js');

const PORT = 3000;
const DATA = [
  {
    name: 'Portal Gun',
    categories: ['Gadget', 'Weapon'],
  },
  {
    name: 'Plumbus',
    categories: ['Gadget'],
  },
  {
    name: `Yummy' Yums`,
    categories: ['Food'],
  },
  {
    name: 'Kalaxian Crystals',
    categories: ['Food'],
  },
];

const app = express();
app.use(express.urlencoded());
app.use(express.json());

const url = 'mongodb://localhost:27017/shop';
mongoose
  .connect(url)
  .then(() => {
    console.log('connected to database shop ...');
  });

app.post('/reset', async (req, res) => {
  await Promise.all([
    Category.deleteMany(),
    Product.deleteMany(),
    Rating.deleteMany(),
  ]);
  const products = await Product.insertMany(
    DATA.map((o) => ({ name: o.name }))
  );

  const categories = await Category.insertMany(
    DATA.map((o) => o.categories)
      .flat(1)
      .map((name) => ({
        name,
        products: DATA.filter((o) => o.categories.includes(name)).map(
          (o) => products.find((p) => p.name === o.name)._id
        ),
      }))
  );

  res.send({ products, categories });
});

app.get('/products', async (req, res) => {
  // TODO: Implement
});

app.post('/products/:id/ratings', async (req, res, next) => {
  // TODO: Implement
});

app.get('/categories', async (req, res) => {
  // TODO: Implement
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
