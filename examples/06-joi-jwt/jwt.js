const jwt = require("jsonwebtoken")
const { User } = require("./mongoose")

const SECRET = "my-secret"
const JWT_EXPIRES_IN = "3h"

let JWT_ENABLED = false

module.exports.enableJWT = function () { JWT_ENABLED = true }
module.exports.JwtIsEnabled = function () { return JWT_ENABLED }

module.exports.generateJwtToken = function (payload) {
  return jwt.sign(payload, SECRET, { expiresIn: JWT_EXPIRES_IN })
}

module.exports.authenticateJwtToken = function (req, res, next) {
  if (!JWT_ENABLED) return next()
  else {
    const authHeader = req.header("Authorization")
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
      console.warn("No Authorization Header found")
      return res.status(401).send("No Authorization Token")
    }

    jwt.verify(token, SECRET, (err, content) => {
      if (err) {
        console.error(err.message, token)
        return res.status(403).send("Invalid Authorization Token")
      }

      User.findById(content.userId).then(user => {
        if (!user) return res.status(401).send("Invalid Authentication")

        req.user = user
        req.userId = user.id
        next()
      })
    })
  }
}