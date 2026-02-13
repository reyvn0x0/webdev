const { EventEmitter } = require('events');
const timer = require('timers');

const emitter = new EventEmitter();

var x = 0;

emitter.on('add', function (a, b) {
  x = x + 1;
  timer.setTimeout(function () {
    x = x + 1;
  }, 0);
});
emitter.on('add', function (a, b) {
  sleep(function () {
    console.log(`Timeout 0 sec., sleep 5 sec.:  x = ${x}`);
  }, 5000);
});

function sleep(callback, t) {
  const start = new Date().getTime();
  while (new Date().getTime() < start + t);
  callback();
}

emitter.emit('add', 3, 5);
