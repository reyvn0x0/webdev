const express = require('express');
const app = express();

const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

// Wildcard route
app.all(/.*/, (req, res, next) => {
  console.log(`wildcard-route: ${req.method} ${req.url}`);
  next();
});

// Middleware (Best Practice)
app.use((req, res, next) => {
  console.log(`middleware: ${req.method} ${req.url}`);
  next();
});

app.get('/fruits', (req, res) => {
  res.send(DATA);
});

app.post('/fruits', (req, res) => {
  const { name, color } = req.body;
  if (DATA.find((o) => o.name === name) !== null) {
    res.send('Duplicate name');
  } else {
    const id = Math.max(...DATA.map((o) => o.id)) + 1;
    const fruit = { id, name, color };
    DATA.push(fruit);
    res.send(fruit);
  }
});

app.listen(3000);
console.log('REST server running on localhost:3000');
