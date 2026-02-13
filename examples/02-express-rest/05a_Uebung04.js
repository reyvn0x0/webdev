const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded());


const DATA = [
  { id: 1, name: 'Apfel', color: 'gelb,rot' },
  { id: 2, name: 'Birne', color: 'gelb,grün' },
  { id: 3, name: 'Banane', color: 'gelb' },
];

// Middleware für Protokollierung
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  console.log(`    Query-Params: ${JSON.stringify(req.query)}`);
  console.log(`    Body: ${JSON.stringify(req.body)}`);
  console.log(`-----------------------------------`);
  next();
});

app.route('/fruits')
.get((req, res) => {
  res.send(DATA);
})
.post((req, res) => {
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
})

app.route('/fruits/:id')
.get( (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    console.log(id);
    const item = DATA.find((o) => o.id === id);
    if (item==null) {
      throw new Error('NOT FOUND')
    } else {
      res.send(item);
    }
  } catch (err) {
    next(err)
  }
})
.put((req, res) => {
  const id = parseInt(req.params.id);
  const index = DATA.findIndex((o) => o.id === id);
  if (index === -1) {
    res.status(400).send('Unknown id');
  } else {
    DATA.splice(index, 1, { ...req.body, id });
    res.send();
  }
})
.patch((req, res) => {
  const id = parseInt(req.params.id);
  const index = DATA.findIndex((o) => o.id === id);
  if (index === -1) {
    res.status(400).send('Unknown id');
  } else {
    //DATA.splice(index, 1, { ...DATA[index], ...req.body });
    Object.assign(DATA[index], req.body)
    res.send();
  }
})
.delete((req, res) => {
  const id = parseInt(req.params.id);
  const index = DATA.findIndex((o) => o.id === id);
  if (index === -1) {
    res.status(400).send('Unknown id');
  } else {
    DATA.splice(index, 1);
    res.send(204);
  }
})

app.use((req,res) => {
  res.status(404)
  res.send('not found')
})

app.use((err, req, res, next) => {
  res.status(500)
  res.send('Internal Server Error')
  console.log(err)
})

app.listen(3000);
console.log('REST server running on localhost:3000');
