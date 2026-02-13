const express = require('express');

const PORT = 3000;
const DATA = [
  { id: 1, name: 'Homer', show: 'Simpsons' },
  { id: 2, name: 'Marge', show: 'Simpsons' },
  { id: 3, name: 'Bart', show: 'Simpsons' },
  { id: 4, name: 'Lisa ', show: 'Simpsons' },
  { id: 5, name: 'Maggie', show: 'Simpsons' },
  { id: 6, name: 'Rick', show: 'Rick & Morty' },
  { id: 7, name: 'Beth', show: 'Rick & Morty' },
  { id: 8, name: 'Jerry', show: 'Rick & Morty' },
  { id: 9, name: 'Summer', show: 'Rick & Morty' },
  { id: 10, name: 'Morty', show: 'Rick & Morty' },
];

const app = express();

app.use(express.json());
app.use(express.urlencoded());

// Logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()}: ${req.method} ${req.url}`);
  next();
});

// Error route
app.get('/error', (req, res, next) => {
  next(new Error('Simulate an error'));
});

app.get('/characters', (req, res, next) => {
  try {
    let result = DATA;
    if (req.query.name) {
      result = result.filter((o) => o.name.includes(req.query.name));
    }
    if (req.query.show) {
      result = result.filter((o) => o.show.includes(req.query.show));
    }
    res.send(result);
  } catch (err) {
    next(err);
  }
});

app.get('/characters/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const item = DATA.find((o) => o.id === id);
    res.send(item);
  } catch (err) {
    next(err);
  }
});

app.post('/characters', (req, res, next) => {
  try {
    const { name, color } = req.body;
    if (DATA.some((o) => o.name === name)) {
      res.status(400);
      res.send('Duplicate name');
    } else {
      const id = Math.max(...DATA.map((o) => o.id)) + 1;
      const fruit = { id, name, color };
      DATA.push(fruit);
      res.send(fruit);
    }
  } catch (err) {
    next(err);
  }
});

app.put('/characters/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = DATA.findIndex((o) => o.id === id);
    if (index === -1) {
      res.status(400).send('Unknown id');
    } else {
      DATA.splice(index, 1, { ...req.body, id });
      res.send();
    }
  } catch (err) {
    next(err);
  }
});

app.patch('/characters/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const item = DATA.find((o) => o.id === id);
    if (!item) {
      res.status(400).send('Unknown id');
    } else {
      Object.assign(item, req.body);
      res.send();
    }
  } catch (err) {
    next(err);
  }
});

app.delete('/characters/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = DATA.findIndex((o) => o.id === id);
    if (index === -1) {
      res.status(400).send('Unknown id');
    } else {
      DATA.splice(index, 1);
      res.send(204);
    }
  } catch (err) {
    next(err);
  }
});

// 404-Handler
app.use((req, res) => {
  res.status(404).send({ message: 'Not found' });
});

// Error-Middleware
app.use((err, req, res, next) => {
  res.status(500).send({ message: 'InternalServerError' });
  console.error(err);
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
