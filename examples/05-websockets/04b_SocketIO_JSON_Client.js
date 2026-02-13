const io = require('socket.io-client');
const socket = io.connect('http://localhost:3000/');

socket.on('connect', () => {
  console.log('Connected to server ...');
  socket.emit('message', {
    id: `client-${socket.id}`,
    text: 'Hallo! Ich bin der neue Client!!',
  });
});

socket.on('message', (message) => {
  console.log(`received message from ${message.id} => ${message.text}`);
});
