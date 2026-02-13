const express = require('express');
const http = require('http');
const SocketIO = require('socket.io');

const PORT = 3000;

const app = express();

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/socketio.html');
});

const io = SocketIO();

server = http.createServer(app);
server.listen(PORT);

io.attach(server); // default socket namespace

io.on('connection', (socket) => {
  console.log('new connection with socket id: ' + socket.id);
  socket.emit('greeting', 'Hello, i got you with socket id: ' + socket.id);
  socket.on('greeting', (data) => console.log(data))
  socket.emit('data', {name: 'Fridtjof', room: 324} );
});

console.log(`express and socket.io server running on port ${PORT} ...`);
