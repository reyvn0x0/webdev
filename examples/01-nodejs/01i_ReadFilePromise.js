const fs = require('fs').promises;

fs.readFile(__dirname + '/public/Hallo.html')
  .then((data) => {
    console.log(data.toString());
  })
  .catch((err) => {
    console.log(err);
  });
