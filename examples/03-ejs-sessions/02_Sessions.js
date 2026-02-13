const express = require('express');
const session = require('express-session');

const app = express();

app.use(
  session(
    {
      secret: 'mykey',
      resave: false, // nur speichern, wenn sich etwas ändert
      saveUninitialized: true, // neue Sessions immer speichern
      cookie: { maxAge: 5000 }, 
    } // Ablaufzeit der Session in milli secs
  )
);

app.get('/', function (req, res) {
  if (req.session.count) {
    req.session.count++;
    res.setHeader('Content-Type', 'text/html');
    res.write('<p>count: ' + req.session.count + '</p>');
    res.write('<p>expires in: ' + req.session.cookie.maxAge / 1000 + ' s</p>');
    res.end();
  } else {
    req.session.count = 1;
    //req.session.warenkorb = []
    res.end('Willkommen zu der Session. Refresh!');
  }
});

app.listen(3000);
console.log('Session server running on localhost:3000');
