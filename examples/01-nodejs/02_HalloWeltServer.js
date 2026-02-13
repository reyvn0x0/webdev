const http = require('http');

const app = http.createServer(function (request, response) {
  response.writeHead(200, {
    'Content-Type': 'text/html',
  });
  response.write('<h1>Hallo Welt!</h1>');
  response.end();
});

app.listen(3000);
console.log('HelloServer running on 127:0:0:1:3000 ...');
