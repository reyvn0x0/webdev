const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();

app.use(express.urlencoded());
app.use(express.json());

let db = null;
const url = `mongodb://localhost:27017`;

MongoClient.connect(url, {
  useUnifiedTopology: true
}).then((connection) => {
  db = connection.db('food_2');
  console.log('connected to database food ...');
});

app.post('/example-create-collection-fruits', async (req, res, next) => {
  try {
    await db.createCollection('fruits');
    res.send('Collection fruits created ...');
  } catch (err) {
    next(err);
  }
});

app.post('/example-drop-db-food', async (req, res, next) => {
  try {
    await db.dropDatabase('food_2');
    res.send('Database food dropped!');
  } catch (err) {
    next(err);
  }
});

app.post('/example-drop-collection-fruits', async (req, res, next) => {
  try {
    await db.dropCollection('fruits');
    res.send('Collection fruits dropped!');
  } catch (err) {
    next(err);
  }
});

app.post('/example-create/fruits', async (req, res, next) => {
  try {
    const { name, color } = req.body;
    const fruit = { name, color };

    const doc = await db.collection('fruits').findOne({ name: name });
    if (doc) {
      res.status(400).send('fruit found, delete first ...');
      return;
    }

    await db.collection('fruits').insertOne(fruit);
    res.send(`${name} inserted ...`);
  } catch (err) {
    next(err);
  }
});

app.get('/example-find-one/fruits/:name', async (req, res, next) => {
  try {
    const { name } = req.params;

    const fruit = await db.collection('fruits').findOne({ name });
    if (fruit) {
      res.send(fruit);
    } else {
      res.status(400).send('not found ...');
    }
  } catch (err) {
    next(err);
  }
});

app.get('/example-find-regex/fruits/:name', async (req, res, next) => {
  try {
    const { name } = req.params;

    const fruits = await db.collection('fruits').find({ name: { $regex: name } }).toArray();
    if (fruits) {
      res.send(fruits);
    } else {
      res.status(400).send('not found ...');
    }
  } catch (err) {
    next(err);
  }
});

app.post('/example-insert-many/fruits', async (req, res, next) => {
  try {
    const { fruits } = req.body;
    await db.collection('fruits').insertMany(fruits);
    res.send(`Fruits inserted`);
  } catch (err) {
    next(err);
  }
});

app.get('/example-list/fruits', async (req, res, next) => {
  try {
    const fruits = await db.collection('fruits').find().toArray();
    res.send(fruits);
  } catch (err) {
    next(err);
  }
});

app.delete('/example-delete/fruits/:name', async (req, res, next) => {
  try {
    const { name } = req.params;
    const result = await db.collection('fruits').deleteOne({ name });
    if (result.deletedCount > 0) {
      res.send(`${name} deleted ...`);
    } else {
      res.status(400).send('fruit not found, nothing to delete ...');
    }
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
