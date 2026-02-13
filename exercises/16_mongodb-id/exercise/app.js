const express = require('express');
const { MongoClient, ObjectID } = require('mongodb');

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
  db = connection.db('fruits');
  console.log('connected to database fruits ...');
});

app.post('/init', async (req, res) => {
  const result = await db.collection("fruits").insertMany(DATA)
  res.send(result)
})

app.get('/fruit/:id', async (req,res) => {
    
})

app.put('/fruit/:id', async (req,res) => {
    
})

app.delete('/fruit/:id', async (req,res) => {
    
})

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);