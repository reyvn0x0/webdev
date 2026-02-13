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
  const products = await Product.find();
  res.send(products);
});

app.post('/products/:id/ratings', async (req, res, next) => {
  try {
    // Get product by id
    const product = await Product.findById(req.params.id);
    if (product === null) {
      res.status(400).send('Invalid id');
      return;
    }

    // Create new rating
    await new Rating({
      product: product._id,
      value: req.body.value,
    }).save();

    // Calculate average rating of product
    const average = await Rating.aggregate()
      .match({
        product: product._id,
      })
      .group({
        _id: null,
        average: {
          $avg: '$value',
        },
      })
      .exec();

    // Store average rating in product doc
    product.rating = average[0].average;
    await product.save();

    // Return product
    res.send(product);
  } catch (err) {
    next(err);
  }
});

app.get('/categories', async (req, res) => {
  const categories = await Category.find().populate('products');

  res.send(
    categories.map((o) => ({
      id: o._id,
      name: o.name,
      products: o.products.map((o) => ({
        id: o._id,
        name: o.name,
        rating: o.rating,
      })),
    }))
  );
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
