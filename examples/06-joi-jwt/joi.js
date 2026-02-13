const joi = require("joi")
const { JwtIsEnabled } = require("./jwt")

let JOI_ENABLED = false

module.exports.enableJOI = function () { JOI_ENABLED = true }

module.exports.signupSchema = joi.object({
  name: joi.string().alphanum().min(6).max(30).required(),
  email: joi.string().email().required(),
  password: joi.string().alphanum().min(6).max(128).required()
})

module.exports.loginSchema = joi.object({
  name: joi.string().alphanum().min(6).max(30).required(),
  password: joi.string().alphanum().min(6).max(128).required()
})

if (JwtIsEnabled()) module.exports.authorizationSchema = joi.string().length(24).label("Authorization")
else module.exports.authorizationSchema = joi.string().label("Authorization")

module.exports.userQuerySchema = joi.object({
  id: joi.string().length(24)
})

module.exports.validateSchema = function (schema = null, property = null) {
  function middleware(req, res, next) {
    if (!JOI_ENABLED) return next()
    else {
      let data = null
      if (property == "Authorization") data = req.header(property)?.split(" ")[1]
      else data = req[property]
      const { value, error } = schema.validate(data)

      if (error) {
        next(error);
        return;
      }
      else next()
    }
  }

  return middleware
}