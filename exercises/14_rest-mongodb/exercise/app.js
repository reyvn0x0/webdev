const express = require('express');
const { MongoClient} = require('mongodb');

const PORT = 3000;
const DATA = [
  { name: 'Apfel', color: 'gelb,rot' },
  { name: 'Birne', color: 'gelb,grün' },
  { name: 'Banane', color: 'gelb' }
];

const app = express();
app.use(express.urlencoded());
app.use(express.json());

let db = null;
const url = `mongodb://localhost:27017`;
MongoClient.connect(url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then((connection) => {
  db = connection.db('food');
  console.log('connected to database food ...');
});

app.get('/create', async(req,res) =>{
    // TODO: Implement
})

app.post('/insertDATA', async (req, res) => {
  // TODO: Implement
});

app.post('/oneFruit', async (req, res) => {
  // TODO: Implement
});

app.get('/fruits', async (req, res) => {
  // TODO: Implement
});

app.get('/oneFruit/:name', async (req, res) => {
    // TODO: Implement
});

app.put('/oneFruit/:name', async (req,res) =>{
    // TODO: Implement
})

app.delete('/oneFruit/:name', async (req,res) =>{
    // TODO: Implement
})

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);