const express = require('express');
const jwt = require('jsonwebtoken');
const { joi } = require('./utils/joi');

const SECRET = 'very-secure';
const USERS = [];

const app = express();

app.use(express.json());
app.use(express.urlencoded());

const schema = joi.object({
  name: joi.string().min(2).required(),
  email: joi.string().email().required(),
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validation
  // DB-Check

  const user = USERS.find((o) => o.email === email);

  if (!user) {
    res.status(400).send();
    return;
  }

  const role = email === 'jane.doe@gmx.de' ? 'admin' : 'user';

  const token = jwt.sign({ ...user, role }, SECRET, {
    issuer: 'my-app.com',
  });

  res.send({
    token,
  });
});

app.post('/users', (req, res, next) => {
  const { name, email } = req.body;

  const { value, error } = schema.validate({ name, email });

  if (error) {
    next(error);
    return;
  }

  const id = Math.max(...USERS.map((o) => o.id), 0) + 1;

  const user = { id, ...value };

  USERS.push(user);

  res.send(user);
});

app.use((req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, SECRET);
    console.log(decoded);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).send();
  }
});

app.get('/users', (req, res) => {
  if (req.user.role !== 'admin') {
    res.status(403).send({ message: 'Only admin can view all users' });
    return;
  }

  res.send(USERS);
});

app.delete('/users/:id', (req, res) => {
  if (req.user.role === 'admin' || parseInt(req.params.id) === req.user.id) {
    USERS.splice(
      USERS.findIndex((o) => o.id === req.params.id),
      1
    );
    res.status(204).send();
  }
  res.status(403).send();
});

app.use((err, req, res, next) => {
  if (err instanceof joi.ValidationError) {
    res.status(400).send(err);
    return;
  }
  res.status(500).send();
});

app.listen(3000);
