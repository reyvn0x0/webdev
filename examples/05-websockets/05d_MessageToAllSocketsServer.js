const express = require('express');
const http = require('http');
const app = express();

const SocketIO = require('socket.io');
const io = SocketIO();

// URL-Format: http://localhost:3000/WDBackend/<Dateipfad>

// Alle statischen Dateien liegen als <Dateipfad> unterhalb des
// Wurzelverzeichnisses <Pfad der Server-js_Datei>/public

app.use('/WDBackend', express.static(__dirname + '/public'));

server = http.createServer(app);
server.listen(3000); // Port-Nummer 3000

io.attach(server); // default socket namespace

io.of('/chat').on('connection', (socket) => {
  socket.on('message', (message) => {
    console.log(`Received namespace chat message => ${message}`);
    socket.broadcast.emit('message', message);
  });
  socket.emit('message', 'Hello! Welcome to namespace chat!!');
});

setInterval(
  () => io.of('/chat').emit('message', '5 second tick from server'),
  5000
);

console.log('static express and socket.io server running on port 3000 ...');
