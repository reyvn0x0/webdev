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

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()}: ${req.method} ${req.url}`);
  next();
});

app
  .route('/fruits')
  .get((req, res) => {
    res.send(DATA);
  })
  .post((req, res) => {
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

app
  .route('/fruits/:id')
  .get((req, res) => {
    const id = parseInt(req.params.id);
    const item = DATA.find((o) => o.id === id);
    res.send(item);
  })
  .put((req, res) => {
    const id = parseInt(req.params.id);
    const index = DATA.findIndex((o) => o.id === id);
    if (index === -1) {
      res.status(400).send('Unknown id');
    } else {
      DATA.splice(index, 1, { ...req.body, id });
      res.send();
    }
  })
  .patch((req, res) => {
    const id = parseInt(req.params.id);
    const item = DATA.find((o) => o.id === id);
    if (!item) {
      res.status(400).send('Unknown id');
    } else {
      Object.assign(item, req.body);
      res.send();
    }
  })
  .delete((req, res) => {
    const id = parseInt(req.params.id);
    const index = DATA.findIndex((o) => o.id === id);
    if (index === -1) {
      res.status(400).send('Unknown id');
    } else {
      DATA.splice(index, 1);
      res.send(204);
    }
  });

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
