const express = require('express');
const session = require('express-session');

const PORT = 3000;
const RATE_LIMIT = 5000;

const app = express();

// TODO: session middleware

// TODO: Counter middleware

// TODO: Rate limit middleware

// TODO: Base-Endpoint

app.listen(PORT);
console.log(`Server listening on port ${PORT}`);
