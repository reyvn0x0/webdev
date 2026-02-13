const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const PORT = 3000;

const app = express();

app.use(express.urlencoded());
app.use(express.json());

app.set('view engine', 'ejs');

let db = null;
const url = `mongodb://localhost:27017`;
MongoClient.connect(url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then((connection) => {
  db = connection.db('restaurants');
  console.log('connected to database restaurants ...');
});

app.get('/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const match = {};

    if (borough) {
      match.borough = { $regex: borough, $options: 'i' };
    }

    if (cuisine) {
      match.cuisine = { $regex: cuisine, $options: 'i' };
    }

    const result = await db
      .collection('restaurants')
      .aggregate([
        {
          $match: match,
        },
        {
          $project: {
            name: 1,
            cuisine: 1,
            borough: 1,
            street: '$address.street',
            building: '$address.building',
            avg_score: { $avg: '$grades.score' },
            grades: '$grades.grade',
          },
        },
        { $sort: { avg_score: 1 } },
      ])
      .limit(100)
      .toArray();

    const restaurants = result.map((o) => ({
      id: o._id,
      name: o.name,
      street: o.street,
      building: o.building,
      cuisine: o.cuisine,
      borough: o.borough,
      avg_score: o.avg_score,
      last_grade: o.grades[0],
    }));

    res.render('restaurants', { restaurants });
  } catch (err) {
    next(err);
  }
});

app.use('/', express.static(__dirname + '/public'));

app.use((req, res) => {
  res.status(404).send('404: Not found');
});

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
  console.error(err);
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
