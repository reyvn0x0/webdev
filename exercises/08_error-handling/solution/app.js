const express = require('express');

const PORT = 3000;
const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get('/fruits/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const item = DATA.find((o) => o.id === id);
    res.send({ name: item.name, color: item.color });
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
