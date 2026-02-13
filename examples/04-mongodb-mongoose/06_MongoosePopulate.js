const express = require('express');
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
  },
});
const Product = mongoose.model('Product', productSchema);

const categorySchema = new mongoose.Schema({
  name: String,
  products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
  ],
});
const Category = mongoose.model('Category', categorySchema);

const app = express();
app.use(express.urlencoded());
app.use(express.json());

const url = 'mongodb://localhost:27017/shop';
mongoose
  .connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('connected to database shop ...');
  });

app.post('/reset', async (req, res) => {
  await Promise.all([Product.deleteMany(), Category.deleteMany()]);
  const category = new mongoose.Types.ObjectId();
  const products = [
    { _id: new mongoose.Types.ObjectId(), name: 'Hammer', category },
    { _id: new mongoose.Types.ObjectId(), name: 'Feile', category },
    { _id: new mongoose.Types.ObjectId(), name: 'Schrauberzieher', category },
    { _id: new mongoose.Types.ObjectId(), name: 'Bohrer', category },
    { _id: new mongoose.Types.ObjectId(), name: 'Zange', category },
    { _id: new mongoose.Types.ObjectId(), name: 'Spachtel', category }
  ];
  const categories = [
    { _id: category, name: 'Werkzeug', products: products.map((o) => o._id) },
  ];
  const result = await Promise.all([
    Category.insertMany(categories),
    Product.insertMany(products),
  ]);
  res.send(result);
});

app.get('/products', async (req, res) => {
  if (req.query.populated) {
    const products = await Product.find().populate('category');
    res.send(products);
  } else {
    const products = await Product.find();
    res.send(products);
  }
});

app.get('/categories', async (req, res) => {
  if (req.query.populated) {
    const categories = await Category.find().populate('products');
    res.send(categories);
  } else {
    const categories = await Category.find();
    res.send(categories);
  }
});

app.listen(3000);
console.log('Server running at http://127.0.0.1:3000/');
