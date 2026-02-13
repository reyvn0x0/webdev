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

// TODO: Define Mongoose-Schema

// TODO: Add Mongoose-Model

app.post('/init-db', async (req, res) => {
  // TODO: Implement
});

app.get('/fruits', async (req, res) => {
  // TODO: Implement
});

app.post('/fruits', async (req, res) => {
  // TODO: Implement
});

app.get('/fruits/:id', async (req, res) => {
  // TODO: Implement
});

app.put('/fruits/:id', async (req, res) => {
  // TODO: Implement
});

app.delete('/fruits/:id', async (req, res) => {
  // TODO: Implement
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
