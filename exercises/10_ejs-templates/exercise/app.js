const express = require('express');
const { join } = require('path');

const PORT = 3000;
const IMAGES_DIRECTORY = join(__dirname, '..', 'static');
const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

const app = express();

app.use('/static', express.static(IMAGES_DIRECTORY));

// TODO: set view engine

// TODO: implement routes

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
