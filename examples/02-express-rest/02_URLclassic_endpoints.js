const express = require('express');
const app = express();

app.use(express.urlencoded()); // classic URL encoded params

const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

app.get('/fruits', (req, res) => {
  res.send(DATA);
});

app.get('/get-fruit', (req, res) => {
  const id = parseInt(req.query.id);
  const item = DATA.find((o) => o.id === id);
  res.send(item);
});

app.post('/create-fruit', (req, res) => {
  const { name, color } = req.body; // URL encoded POST params
  if (DATA.find((o) => o.name === name)) {
    res.send('Duplicate name');
  } else {
    const id = Math.max(...DATA.map((o) => o.id)) + 1;
    const fruit = { id, name, color };
    DATA.push(fruit);
    res.send(fruit);
  }
});

app.listen(3000);
console.log('URL encoded server running on localhost:3000');
