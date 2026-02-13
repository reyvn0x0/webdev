const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded());

const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

app.get('/fruits', (req, res) => {
    res.send(DATA)
});

// app.get('/fruits{/:id}', (req, res) => {
//   const id = req.params.id
//   if (id == null)
//     res.send(DATA)
//   else {
//     const id_int = parseInt(id)
//     const item = DATA.find((o) => o.id === id_int);
//     res.send(item)
//   }
// });

app.get('/fruits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  console.log(id);
  const item = DATA.find((o) => o.id === id);
  res.send(item);
});

app.post('/fruits', (req, res) => {
  const { name, color } = req.body;
  if (DATA.some((o) => o.name === name)) {
    res.status(400); // StatusCode: BadRequest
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
  const index = DATA.findIndex((o) => o.id === id);
  if (index === -1) {
    res.status(400).send('Unknown id');
  } else {
    Object.assign(DATA[index], req.body);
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

app.listen(3000);
console.log('REST server running on localhost:3000');
