const express = require('express');
const { join } = require('path');

const PORT = 3000;
const DIRECTORY = join(__dirname, '..', 'files');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello world');
});

app.use('/static', express.static(DIRECTORY));

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
