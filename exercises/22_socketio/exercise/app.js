const express = require('express');
const http = require('http');
const SocketIO = require('socket.io');

const PORT = 3000;
const ROOMS = [
  {
    name: 'Lobby',
    messages: [],
  },
  {
    name: 'Kaffeekränzchen',
    messages: [],
  },
  {
    name: 'Nerd-Talk',
    messages: [],
  },
  {
    name: 'Chillout',
    messages: [],
  },
];

const app = express();
const io = SocketIO();

app.use('/public', express.static(__dirname + '/public'));

app.get('/rooms', (req, res) => {
  res.json(ROOMS.map((o) => o.name));
});

app.get('/rooms/:room/messages', (req, res) => {
  res.json(ROOMS.find((o) => o.name === req.params.room).messages);
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

server = http.createServer(app);
server.listen(PORT);

io.attach(server); // default socket namespace

const getCurrentRoom = (socket) => {
  // TODO return the first room of the socket
};

io.on('connection', (socket) => {
  console.log('new connection with socket id: ' + socket.id);

  socket.on('join', (room) => {
    // Leave current room
    const currentRoom = getCurrentRoom(socket);
    // TODO leave room
    console.log(`[Room ${currentRoom}] ${socket.id} left`);

    // Join new room
    // TODO join room
    console.log(`[Room ${room}] ${socket.id} joined`);
  });

  socket.on('message', (text) => {
    // Get current room
    const room = getCurrentRoom(socket);

    // Log text to console
    console.log(`[Room ${room}] ${socket.id}: ${text}`);

    const message = { id: socket.id, text };

    // Store message on server
    ROOMS.find((o) => o.name === room).messages.push(message);

    // Emit message on socket
    // TODO emit message
  });
});

console.log(`express and socket.io server running on port ${PORT} ...`);
