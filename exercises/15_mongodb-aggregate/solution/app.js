const express = require('express');
const { MongoClient } = require('mongodb');

const PORT = 3000;

const app = express();

app.use(express.urlencoded());
app.use(express.json());

let db = null;
const url = `mongodb://localhost:27017`;
MongoClient.connect(url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then((connection) => {
  db = connection.db('restaurants');
  console.log('connected to database restaurants ...');
});


app.get('/restaurants', async (req,res,next) => {
  try{
    const {cuisine, zipcode} = req.body
    const restaurants = await db.collection('restaurants').aggregate([
      {
        '$match': {
          'cuisine': cuisine, 
          'address.zipcode': { $regex: zipcode, $options: 'i' } //Möglichkeit mit RegEx
        }
      }, 
      {
        '$project': {
          '_id': 0, 
          'name': 1, 
          'street': 1, 
          'address.zipcode': 1, 
          'cuisine': 1
        }
      }
    ]).toArray()
    res.send(restaurants)
  }catch(err){
    next(err)
  }
})


app.get('/areas', async (req, res, next) => {
  try {
    const { cuisine } = req.query;

    const restaurants = await db.collection('restaurants').aggregate([
        {
          $match: {
            cuisine: { $regex: cuisine, $options: 'i' },
          },
        },
        {
          $project: {
            zipcode: '$address.zipcode',
            avg_score: { $avg: '$grades.score' },
          },
        },
        {
          $group: {
            _id: '$zipcode',
            count: { $sum: 1 },
            avg_score: { $avg: '$avg_score' },
          },
        },
        { 
          $sort: { 
            avg_score: -1 
          } 
        },
      ])
      .toArray();

    res.send(restaurants);
  } catch (err) {
    next(err);
  }
});

// This route is the solution for Exercise 0.9 in the lecture slides. It's
// slightly different from this exercise.
app.get('/ex09', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const restaurants = await db
      .collection('restaurants')
      .aggregate([
        {
          $match: {
            borough: borough,
            cuisine: cuisine,
          },
        },
        {
          $project: {
            name: '$name',
            zip: '$address.zipcode',
            avg_score: { $avg: '$grades.score' },
          },
        },
        {
          $group: {
            _id: '$zip',
            score: {
              $avg: '$avg_score',
            },
          },
        },
        {
          $sort: {
            score: 1,
          },
        },
      ])
      .toArray();

    res.send(restaurants);
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).send('404: Not found');
});

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
  console.error(err);
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);



