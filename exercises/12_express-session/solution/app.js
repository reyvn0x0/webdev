const express = require('express');
const session = require('express-session');

const PORT = 3000;
const RATE_LIMIT = 5000;

const app = express();

app.use(
  session({
    secret: 'mykey',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 },
  })
);

app.use((req, res, next) => {
  console.log(res.req.url);
  if (!req.session.count) {
    req.session.count = 0;
  }
  req.session.count++;
  next();
});

app.use((req, res, next) => {
  if (req.session.timestamp) {
    const timeElapsed = Date.now() - req.session.timestamp;
    if (timeElapsed < RATE_LIMIT) {
      const timeToWait = RATE_LIMIT - timeElapsed;
      res.status(429).send(`Limit reached. Wait ${timeToWait} milliseconds. `);
      return; // exit function to skip next() call
    }
  }
  req.session.timestamp = Date.now();
  next();
});

app.get('/', (req, res) => {
  res.send(`Request counter: ${req.session.count}`);
});

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
