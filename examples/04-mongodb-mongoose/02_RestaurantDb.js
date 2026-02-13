const express = require('express');
const { MongoClient } = require('mongodb');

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
  console.log('connected to database test ...');
});

app.get('/collections', async (req, res, next) => {
  try {
    const collections = await db.listCollections().toArray();
    res.send(collections);
  } catch (err) {
    next(err);
  }
});

app.get('/example-find-one/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const restaurant = await db.collection('restaurants')
                                .findOne( { borough, cuisine } );

    res.send(restaurant);
  } catch (err) {
    next(err);
  }
});

app.get('/example-find-by-name-regex/restaurants/:name', async (req, res, next) => {
  try {
    const { name } = req.params;

    const restaurants = await db
      .collection('restaurants')
      .find({ name: { $regex: name, $options: 'i' } }).toArray()

    const result = restaurants.map( elem => elem.name )  

    res.send(result);
} catch (err) {
    next(err);
  }
});

app.get('/example-find-by-name/restaurants/:name', async (req, res, next) => {
  try {
    const { name } = req.params;

//    const restaurant = await db
    const result = await db
      .collection('restaurants')
//      .find({ name: { $regex: name, $options: 'i' } }).toArray()
      .findOne({ name })

//    const result = restaurants.map( elem => elem.name )  

    res.send(result);
} catch (err) {
    next(err);
  }
});

app.get('/example-list/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const restaurants = await db
      .collection('restaurants')
      .find({ borough, cuisine })
      .toArray();

    res.send(
        restaurants.map(  (elem) => elem.name   )
        );
  } catch (err) {
    next(err);
  }
});

app.get('/example-zip/restaurants', async (req, res, next) => {
  try {
    const { cuisine, zip } = req.query;

    const restaurants = await db
      .collection('restaurants')
      .find({ 'address.zipcode': zip, cuisine })
      .toArray();

    res.send(
      restaurants.map( (o) => ({ name: o.name, zip: o.address.zipcode }) )
    );
  } catch (err) {
    next(err);
  }
});

app.get('/example-zip-range/restaurants', async (req, res, next) => {
  try {
    const { zipMin, zipMax, cuisine } = req.query;

    const query = {
      'address.zipcode': { $gte: zipMin, $lt: zipMax }, // es gibt auch  $eq, $in, $neq, $nin ...
      cuisine,
    };

    const restaurants = await db
      .collection('restaurants')
      .find(query)
      .toArray();

    console.log(restaurants)

    res.send(
      restaurants.map((o) => ({ name: o.name, zip: o.address.zipcode }))
    );
  } catch (err) {
    next(err);
  }
});

app.get('/example-zip-or-cuisine/restaurants', async (req, res, next) => {
  try {
    const { zip, cuisine } = req.query;

    const query = { $or: [{ 'address.zipcode': zip }, { cuisine }] };

    const restaurants = await db
      .collection('restaurants')
      .find(query)
      .toArray();

    res.send(
      restaurants.map((o) => ({
        name: o.name,
        cuisine: o.cuisine,
        zip: o.address.zipcode,
      }))
    );
  } catch (err) {
    next(err);
  }
});

app.get('/example-fields/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const query = { borough, cuisine };
    //const fields = { projection: { bezeichnung: '$name', plz: '$address.zipcode' } };
    const fields = { projection: { name: 1, 'address.street': 1, _id: 0 } };

    const restaurants = await db
      .collection('restaurants')
      .find(query, fields)
      .toArray();

    res.send(restaurants);
  } catch (err) {
    next(err);
  }
});

app.get('/example-sort/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const query = { borough, cuisine };
    const fields = { projection: { name: 1, borough: 1, _id: 0 } };
    const sorting = { name: 1 };

    const restaurants = await db
      .collection('restaurants')
      .find(query, fields)
      .sort(sorting)
      .toArray();

    res.send(restaurants);
  } catch (err) {
    next(err);
  }
});

app.get('/example-avg-score/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const restaurants = await db
      .collection('restaurants')
      .aggregate([
        {
          $match: { borough, cuisine }, // WHERE in sql
        },
        {
          // SELECT in sql
          $project: { _id: 0,
                      bez: '$name', 
                      plz: '$address.zipcode', 
                      bewertung: { $avg: '$grades.score' } }, // $min, $max, $sum (grades ist Array)
        },
        { $sort: { bewertung: 1 } },
      ])
      .toArray();

    res.send(restaurants);
  } catch (err) {
    next(err);
  }
});

app.get('/example-ex-09-1/restaurants', async (req, res, next) => {
  try {
    const { zip, cuisine } = req.query;

    const result = await db.collection('restaurants').find(
      { "cuisine":cuisine, "address.zipcode":zip },
      { projection: {name:1, address:1, _id:0}}
    ).toArray()

    res.send(result)
  } catch (err) {
    next(err);
  }
})






app.get('/example-group/restaurants', async (req, res, next) => {
  try {
    const { borough, cuisine } = req.query;

    const restaurants = await db
      .collection('restaurants')
      .aggregate([
        {
          $match: { borough, cuisine }, // WHERE in sql
        },
        {
          // GROUP BY in sql
          $group: {
            _id: '$address.zipcode',
            count: { $sum: 1 }, // Zählen der Instanzen mit identischem Zipcode (es wird stets 1 akkumuliert)
          },
        },
        { $sort: { _id: 1 } },
      ])
      .toArray();

    res.send(restaurants);
  } catch (err) {
    next(err);
  }
});

app.patch(
  '/example-update-cuisine/restaurants/:name',
  async (req, res, next) => {
    try {
      const { name } = req.params;

      // req.body = {cuisine: 'Asian'}

      const { cuisine } = req.body
      // const cuisine = req.body.cuisine
      // cuisine = 'Asian'
      
      const query = { name };
      const update = {
        $set: { cuisine },
        // $set: {cuisine: cuisine} -> {cuisine: 'Asian'}
        
        $currentDate: { lastModified: true },
      };

      const obj = await db.collection('restaurants').updateOne(query, update);

      if (obj.result.nModified === 0) {
        res.send('not document updated');
      } else {
        res.send('update successful: ' + JSON.stringify(obj.result));
      }
    } catch (err) {
      next(err);
    }
  }
);

app.patch('/example-update-name/restaurants/:name', async (req, res, next) => {
  try {
    const { name } = req.params;
    const newName = req.body.name;

    const query = { name };
    const update = {
      $set: { name: newName },
      $currentDate: { lastModified: true },
    };

    const obj = await db.collection('restaurants').updateOne(query, update);

    if (obj.result.nModified === 0) {
      res.send('not document updated');
    } else {
      res.send('update successful: ' + obj);
    }
  } catch (err) {
    next(err);
  }
});

app.post(
  '/example-push-grade-score/restaurants/:name',
  async (req, res, next) => {
    try {
      const { name } = req.params;
      const { grade, score } = req.body;

      const newGrade = { date: new Date(), grade, score };

      const query = { name };
      const update = {
        $push: { grades: newGrade },
        $currentDate: { lastModified: true },
      };

      const obj = await db.collection('restaurants').updateOne(query, update);

      if (obj.result.nModified === 0) {
        res.send('not document updated');
      } else {
        res.send('update successful: ' + obj);
      }
    } catch (err) {
      next(err);
    }
  }
);

app.delete(
  '/example-pop-grade-score/restaurants/:name',
  async (req, res, next) => {
    try {
      const { name } = req.params;

      const query = { name };
      const update = {
        $pop: { grades: 1 },
        $currentDate: { lastModified: true },
      };

      const obj = await db.collection('restaurants').updateOne(query, update);

      if (obj.result.nModified === 0) {
        res.send('not document updated');
      } else {
        res.send('update successful: ' + obj);
      }
    } catch (err) {
      next(err);
    }
  }
);

app.use((req, res) => {
  res.status(404).send('404: Not found');
});

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
  console.error(err);
});

app.listen(3000);
console.log('Server running at http://127.0.0.1:3000/');
