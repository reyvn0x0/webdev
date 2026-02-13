const http = require('http');
const fs = require('fs');

const app = http.createServer((request, response) => {
  fs.readFile(__dirname + '/public/Hallo2.html', (err, data) => {
    response.writeHead(200, {
      'Content-Type': 'text/html',
    });
    response.write(data);
    response.end();
  });
});

app.listen(3000); // die event loop auf dem Server!
console.log('HelloServer running on 127.0.0.1:3000 ...');