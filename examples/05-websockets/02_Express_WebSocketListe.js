const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const PORT = 3000;

const app = express();

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/websocketListe.html');
});

const server = http.createServer(app);
server.listen(PORT);

const socketsListe = []   // alle Sockets in diesem Server

const ws = new WebSocket.Server({ server });

ws.on('connection', (socket) => {

  socket.on('message', (message) => {

    socketsListe.push( {name: message, socket: socket} )

    console.log(message);
    socketsListe.forEach((elem) => 
              elem.socket.send(`Nachricht an ${elem.name}: ${message} ist neu!`));
  });
});

console.log(`express and websocket server running on port ${PORT} ...`);
