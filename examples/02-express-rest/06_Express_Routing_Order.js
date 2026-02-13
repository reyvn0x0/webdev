const express = require('express');
const app = express();

app.use((req, res, next) => {
  console.log(`Logging middleware 1: ${req.method}`);
  next();
});

app.use((req, res, next) => {
  console.log(`Logging middleware 2: ${req.url}`);
  next();
});

app.get('/error', (req, res) => {
  throw new Error('Ups, an error ... ');
});

app.get('/a', (req, res) => {
  res.send('a');
});

app.get('/b', (req, res) => {
  res.send('b');
});

app.post('/c', (req, res) => {
  res.send('c');
});

app.use((req, res) => {
  console.log(404);
  res.status(404).send('Not found: 404');
});

app.use((err, req, res, next) => {
  console.log(500);
  res.status(500).send(err.message + ' 500');
});

app.listen(3000);
