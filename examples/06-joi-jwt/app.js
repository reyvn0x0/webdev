const express = require("express")
const mongoose = require("mongoose")
const { User } = require("./mongoose.js")
const { enableJOI, validateSchema, signupSchema, loginSchema, authorizationSchema, userQuerySchema } = require("./joi")
const { enableJWT, JwtIsEnabled, generateJwtToken, authenticateJwtToken } = require("./jwt")

// Use these methods to enable JOI and JWT authentication
// enableJOI()
// enableJWT()

const app = express();
app.use(express.urlencoded());
app.use(express.json());

app.get("/favicon.ico", (req, res) => {
  res.status(404).send()
})

const url = 'mongodb://localhost:27017/users';
mongoose
  .connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('connected to database users ...');
  });


app.get("/users", validateSchema(userQuerySchema, "query"), authenticateJwtToken, (req, res) => {
  const id = req.query.id
  if (id) {
    console.log("Finding user with id", id)
    User.findById(id).then(user => {
      if (user) res.send(user)
      else res.status(404).send("No user with this id")
    })
  } else {
    console.log("Finding all users")
    User.find().then(userList => res.send(userList))
  }
})

app.get("/users/me", validateSchema(authorizationSchema, "Authorization"), authenticateJwtToken, (req, res) => {
  let userId = null
  if (JwtIsEnabled()) userId = req.userId
  else userId = req.header("Authorization")?.split(' ')[1]

  if (userId) {
    console.log("Finding data for user with id", userId)
    User.findById(userId).then(user => res.send(user))
  } else {
    res.status(401).send("You need to log in")
  }
})

app.post("/users", validateSchema(signupSchema, "body"), (req, res) => {
  console.log("Creating user:", JSON.stringify(req.body))
  User.create(req.body).then(user => res.send(user))
})

app.post("/login", validateSchema(loginSchema, "body"), (req, res) => {
  const { name, password } = req.body
  console.log("User logging in:", name)

  User.find({ name, password }).then(userList => {
    if (userList.length == 0) return res.status(404).send("No user with this information found")
    const userId = userList[0].id

    let authenticationToken = null
    if (JwtIsEnabled()) authenticationToken = generateJwtToken({ userId })
    else authenticationToken = userId

    res.send(authenticationToken)
  })
})

app.use((err, req, res, next) => {
  console.error(err.message)
  res.send(err.message)
})

app.listen(3000, () => console.log("Listening on port 3000..."))