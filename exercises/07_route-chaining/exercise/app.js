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

// TODO: Logging

// TODO: Chained endpoints

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
