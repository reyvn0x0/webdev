const express = require('express');
const { MongoClient } = require('mongodb');

const PORT = 3000;

const app = express();

app.use(express.urlencoded());
app.use(express.json());

let db = null;
const url = `mongodb://localhost:27017`;
MongoClient.connect(url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then((connection) => {
  db = connection.db('restaurants');
  console.log('connected to database restaurants ...');
});

app.get('/restaurants', async (req, res, next) => {
  // TODO: Implementation
});

app.get('/areas', async (req, res, next) => {
  // TODO: Implementation
});

app.use((req, res) => {
  res.status(404).send('404: Not found');
});

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
  console.error(err);
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
