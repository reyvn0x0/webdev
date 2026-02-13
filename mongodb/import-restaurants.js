const { MongoClient } = require('mongodb');
const { createReadStream } = require('fs');
const { createInterface } = require('readline');
const { join } = require('path');

const main = async () => {
  const url = `mongodb://localhost:27017`;

  const connection = await MongoClient.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const db = connection.db('restaurants');

  const lineReader = createInterface({
    input: createReadStream(join(__dirname, 'datasets/restaurants.json')),
    crlfDelay: Infinity,
  });

  const restaurants = new Array();

  for await (const line of lineReader) {
    const restaurant = JSON.parse(line.replace(/\$/g, ''), (key, value) => {
      if (key == 'date' && typeof value === 'object' && value !== null)
        value = new Date(value.date);
      return value;
    });
    restaurants.push(restaurant);
  }

  await db.collection('restaurants').insertMany(restaurants);
  await connection.close();
};

main()
  .then(() => console.log('Successfully imported restaurant dataset'))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
