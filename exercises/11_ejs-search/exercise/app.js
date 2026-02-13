const express = require('express');
const { join } = require('path');

const PORT = 3000;
const DATA = [
  { id: 1, name: 'Homer', show: 'Simpsons' },
  { id: 2, name: 'Marge', show: 'Simpsons' },
  { id: 3, name: 'Bart', show: 'Simpsons' },
  { id: 4, name: 'Lisa', show: 'Simpsons' },
  { id: 5, name: 'Maggie', show: 'Simpsons' },
  { id: 6, name: 'Rick', show: 'Rick & Morty' },
  { id: 7, name: 'Beth', show: 'Rick & Morty' },
  { id: 8, name: 'Jerry', show: 'Rick & Morty' },
  { id: 9, name: 'Summer', show: 'Rick & Morty' },
  { id: 10, name: 'Morty', show: 'Rick & Morty' },
];

const app = express();
const IMAGES_DIRECTORY = join(__dirname, '..', 'images');

app.set('view engine', 'ejs');

app.use('/images', express.static(IMAGES_DIRECTORY));

app.get('/characters', (req, res) => {
  // TODO: filtering
  // TODO: Response-Mapping
  res.render('characters', {
    characters: DATA,
  });
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
