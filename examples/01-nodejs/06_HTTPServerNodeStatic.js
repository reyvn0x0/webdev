const http = require('http');
const { Server } = require('node-static');

const fileserver = new Server();

const app = http.createServer((request, response) => {
  fileserver.serve(request, response);
});

app.listen(3000);
console.log('static http file server running on 127:0:0:1:3000 ...');
