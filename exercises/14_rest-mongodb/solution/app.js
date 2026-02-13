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

const collectionName = 'newFruits'

//1
app.get('/create', async(req,res) =>{
    await db.createCollection(collectionName)
    res.send(`Created new Collection called ${collectionName}.`)
})

//2
app.post('/insertDATA', async (req, res) => {
    const result = await db.collection(collectionName).insertMany(DATA)
    res.send(result)
})

//3
app.post('/oneFruit', async (req, res) => {
    const fruit = req.body
    const result = await db.collection(collectionName).insertOne(fruit)
    res.send(result)
})

//4
app.get('/fruits', async (req, res) => {
  const result = await db.collection(collectionName).find().toArray()
  res.send(result)
})

//5
app.get('/oneFruit/:name', async (req, res) => {
    const searchName = req.params.name
    const result = await db.collection(collectionName).findOne({name: searchName})
    res.send(result)
})

//6
app.put('/oneFruit/:name', async (req,res) =>{
    const searchName = req.params.name
    const { name, color} = req.body //erstellt 2 Variablen Namens: name und color, und schaut in body nach gleichnamigen Feldern zum zuweisen
    const result = await db.collection(collectionName).findOneAndUpdate({ 
        name: searchName
    },
    {
      $set: {
        name: name,
        color: color,
      },
    })
    res.send(result)
})

//7
app.delete('/oneFruit/:name', async (req,res) =>{
    const name = req.params.name
    const result = await db.collection(collectionName).findOneAndDelete({name}) //da die die Variable 
    res.send(result)
})

//8
app.get('/dropCollection', async (req,res) => {
    const result = db.collection(collectionName).drop()
    res.send(`Die collection Namens: ${collectionName} wurde gelöscht. \n ${result}`)
})


app.listen(PORT);
console.log(`Server listening on port ${PORT}`);