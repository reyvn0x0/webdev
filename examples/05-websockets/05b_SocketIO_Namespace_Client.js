const io = require('socket.io-client');
const socket = io.connect('http://localhost:3000/chat');

socket.on('connect', () => {
  console.log('Connected to remote socket in namespace chat ...');
  console.log(`Socket-Id => ${socket.id}`);
});

socket.on('message', (message) => {
  console.log('received chat message: ' + message);
});

socket.emit('message', 'Hallo! Ich bin ein neuer Client im Namespace chat!!');
