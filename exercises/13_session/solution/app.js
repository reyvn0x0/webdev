const express = require('express');
const session = require('express-session');

const PORT = 3000;
const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

const app = express();

app.use(
  session({
    secret: 'mykey',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 120000 },
  })
);

app.use((req, res, next) => {
  if (!req.session.cart) {
    req.session.cart = [];
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded());

app.get('/fruits', (req, res) => {
  res.send(DATA);
});

app.get('/fruits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = DATA.find((o) => o.id === id);
  res.send(item);
});

app.post('/fruits', (req, res) => {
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
});

app.put('/fruits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = DATA.findIndex((o) => o.id === id);
  if (index === -1) {
    res.status(400).send('Unknown id');
  } else {
    DATA.splice(index, 1, { ...req.body, id });
    res.send();
  }
});

app.patch('/fruits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = DATA.find((o) => o.id === id);
  if (!item) {
    res.status(400).send('Unknown id');
  } else {
    Object.assign(item, req.body);
    res.send();
  }
});

app.delete('/fruits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = DATA.findIndex((o) => o.id === id);
  if (index === -1) {
    res.status(400).send('Unknown id');
  } else {
    DATA.splice(index, 1);
    res.send(204);
  }
});

app.get('/cart', (req, res) => {
  res.send(req.session.cart);
});

app.post('/cart', (req, res) => {
  const item = DATA.find((o) => o.id === req.body.id);
  if (item) {
    req.session.cart.push(item);
    res.send();
  } else {
    res.status(400).send('Unknown id');
  }
});

app.delete('/cart', (req, res) => {
  req.session.cart = [];
  res.status(204).send();
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
