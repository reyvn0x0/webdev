const Joi = require('joi');

const joi = Joi.defaults((schema) => {
  // add schema defaults
  return schema;
});

joi.preset = {
  mongoid: Joi.string()
    .required()
    .regex(/^(?=[a-f\d]{24}$)(\d+[a-f]|[a-f]+\d)/i),
};

exports.joi = joi;
