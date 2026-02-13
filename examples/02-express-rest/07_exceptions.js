const express = require('express');
const app = express();
app.get('/', async (req, res) => {         // async -> return Promise
  throw new Error('Something went wrong');
});
app.listen(3100);

