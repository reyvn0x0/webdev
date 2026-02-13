const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const PORT = 3000;

const app = express();

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/websocket.html');
});

const server = http.createServer(app);
server.listen(PORT);

const ws = new WebSocket.Server({ server });

ws.on('connection', (socket) => {
  socket.on('message', (message) => {
    console.log(`Received message => ${message}`);
  });
  socket.send('Hello! Message From Server!!');
});

console.log(`express and websocket server running on port ${PORT} ...`);
