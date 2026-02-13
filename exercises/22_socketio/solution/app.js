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

const getCurrentRoom = (socket) => {
  return [...socket.rooms][0];
};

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

io.on('connection', (socket) => {
  console.log('new connection with socket id: ' + socket.id);

  socket.on('join', (room) => {
    // Leave current room
    const currentRoom = getCurrentRoom(socket);
    socket.leave(currentRoom);
    console.log(`[Room ${currentRoom}] ${socket.id} left`);

    // Join new room
    socket.join(room);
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

    // Emit message to all rooms
    io.to(room).emit('message', message);
  });
});

console.log(`express and socket.io server running on port ${PORT} ...`);
