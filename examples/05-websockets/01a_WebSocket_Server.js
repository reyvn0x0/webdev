const { Server } = require('ws');

const PORT = 3000;

const server = new Server({ port: PORT });

server.on('connection', (socket) => {
  socket.on('message', (message) => {
    console.log(`Received message => ${message}`);
  });
  socket.send('Hello! Message From Server!');
});

console.log(`websocket server listening on port ${PORT} ...`);
