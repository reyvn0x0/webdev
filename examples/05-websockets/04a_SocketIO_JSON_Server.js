const express = require('express');
const http = require('http');
const SocketIO = require('socket.io');

const PORT = 3000;

const app = express();
const io = SocketIO();

server = http.createServer(app);
server.listen(PORT);

io.attach(server);

io.on('connection', (socket) => {
  socket.on('message', (message) => {
    console.log(`Received message from ${message.id} => ${message.text}`);
  });
  socket.emit('message', {
    id: `server-${socket.id}`,
    text: 'Hallo! Willkommen auf dem Server!!',
  });
});

console.log(`express and socket.io server running on port ${PORT} ...`);
