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

app.get('/fruits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = DATA.find((o) => o.id === id);
  res.send({ name: item.name, color: item.color });
});

// TODO: 404-Handler

// TODO: Error-Middleware

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
