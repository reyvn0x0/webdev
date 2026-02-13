const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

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
    const { borough, cuisine, editId } = req.query;
    
    const restaurants = await db
      .collection('restaurants')
      .aggregate([
        {
          $match: {
            borough: { $regex: borough, $options: 'i' },
            cuisine: { $regex: cuisine, $options: 'i' },
          },
        },
        {
          $project: {
            _id: 1,
            name: 1,
            cuisine: 1,
            borough: 1,
            street: '$address.street',
            building: '$address.building',
            avg_score: { $avg: '$grades.score' },
            grades: '$grades.grade',
          },
        },
        { $sort: { avg_score: 1 } }
      ])
      .toArray();
    
    const mappedRestaurants = restaurants.map(r => ({
      _id: r._id,
      name: r.name,
      street: r.street,
      building: r.building,
      cuisine: r.cuisine,
      borough: r.borough,
      avg_score: r.avg_score,
      last_grade: r.grades[0],
    }));
    
    res.render('restaurants', { restaurants: mappedRestaurants, editId });
  } catch (err) {
    next(err);
  }
});

app.patch('/restaurants/:id', async (req, res, next) => {
  try {
    const id = ObjectId(req.params.id);
    const { name, street, building, cuisine, borough } = req.body;
    
    await db
      .collection('restaurants')
      .updateOne(
        { _id: id },
        {
          $set: {
            name,
            'address.street': street,
            'address.building': building,
            cuisine,
            borough,
          },
          $currentDate: { lastModified: true },
        }
      );
    res.send('Update successful');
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

app.listen(3000);
console.log('Server running at http://localhost:3000/');
