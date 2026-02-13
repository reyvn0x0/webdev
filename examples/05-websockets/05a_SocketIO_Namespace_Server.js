const express = require('express');
const http = require('http');
const SocketIO = require('socket.io');

const PORT = 3000;

const app = express();
const io = SocketIO();

server = http.createServer(app);
server.listen(PORT);

io.attach(server);

io.of('/chat').on('connection', (socket) => {
  socket.on('message', (message) => {
    console.log(`Received namespace chat message => ${message}`);
  });
  socket.emit('message', 'Hello! Welcome to namespace chat!!');
});

console.log(`express and socket.io server running on port ${PORT} ...`);
