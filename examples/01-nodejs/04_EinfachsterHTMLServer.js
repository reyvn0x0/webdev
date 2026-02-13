const http = require('http');
const fs = require('fs');

const app = http.createServer((request, response) => {
  fs.readFile(__dirname + request.url, (err, data) => {
    console.log(request.url)
    const status = err ? 400 : 200;
    const content = err ? err.message : data;
    response.writeHead(status, {
      'Content-Type': 'text/html',
    });
    response.write(content);
    response.end();
  });
});

app.listen(3000); // der event loop auf dem Server!
console.log('HTML-Server running on 127.0.0.1:3000 ...');
