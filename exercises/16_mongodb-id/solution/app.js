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
    let string_id = req.params.id
    const mongo_id_generator = require('mongodb').ObjectId
    let _id = mongo_id_generator(string_id)
    const result = await db.collection('fruits').findOne({_id: _id})
    res.send(result)
})

app.put('/fruit/:id', async (req,res) => {
    const _id = new ObjectID(req.params.id)
    console.log(_id)
    const result = await db.collection('fruits').findOneAndUpdate(
        { _id: _id },
        {
          $set: {
            name: req.body.name,
            cuisine: req.body.cuisine
          },
        }
      );
      res.send(result);
})

app.delete('/fruit/:id', async (req,res) => {
    const result = await db.collection('fruits').findOneAndDelete({
        _id: new ObjectId(req.params.id),
      });
      res.send(result);
})

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);