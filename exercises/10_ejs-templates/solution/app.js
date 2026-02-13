const express = require('express');
const { join } = require('path');

const PORT = 3000;
const STATIC_DIRECTORY = join(__dirname, '..', 'static');
const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

const app = express();

app.set('view engine', 'ejs');
app.use('/static', express.static(STATIC_DIRECTORY));

app.get('/fruits', (req, res) => {
  res.render('list', {
    fruits: DATA,
  });
});

app.get('/fruits/:id', (req, res) => {
  res.render('detail', {
    fruit: DATA.find((o) => o.id === parseInt(req.params.id)),
  });
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
