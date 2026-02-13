const http = require('http');
const fs = require('fs');
const { extname } = require('path');

const app = http.createServer((request, response) => {
  fs.readFile(__dirname + request.url, (err, data) => {
    if (err) {
      response.writeHead(400, { 'Content-Type': 'text/html' });
      response.write(err.message);
      response.end();
      return;
    }

    switch (extname(request.url)) {
      case '.js':
        response.writeHead(200, { 'Content-Type': 'text/javascript' });
        break;
      case '.css':
        response.writeHead(200, { 'Content-Type': 'text/css' });
        break;
      default:
        response.writeHead(200, { 'Content-Type': 'text/html' });
    }
    response.write(data);
    response.end();
  });
});

app.listen(3000); // der event loop auf dem Server!
console.log('HTML-Server running on 127.0.0.1:3000 ...');
