const fs = require('fs');

fs.readFile(__dirname + '/public/Hallo.html', (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(data.toString());
  }
});

// Was passiert hier?
