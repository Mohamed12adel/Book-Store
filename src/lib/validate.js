const Joi = require("joi");
const passwordComplexity = require("joi-password-complexity");

exports.validateUpdateUser = (obj) => {
  const schema = Joi.object({
    email: Joi.string().trim().min(3).max(250).email(),
    name: Joi.string().trim().min(3).max(250),
    password: Joi.string().min(8),
  });
  return schema.validate(obj);
};

exports.validateCreateAuthor = (obj) => {
  const schema = Joi.object({
    firstName: Joi.string().required().trim().min(3).max(100),
    lastName: Joi.string().min(3).max(100).trim().required(),
    nationality: Joi.string().required().trim().min(3).max(100),
    image: Joi.string(),
  });
  return schema.validate(obj);
};

exports.validateUpdateAuthor = (obj) => {
  const schema = Joi.object({
    firstName: Joi.string().trim().min(3).max(100),
    lastName: Joi.string().trim().min(3).max(100),
    nationality: Joi.string().trim().min(3).max(100),
    image: Joi.string(),
  });
  return schema.validate(obj);
};

exports.validateCreateBook = (obj) => {
  const schema = Joi.object({
    title: Joi.string().trim().min(3).max(250).required(),
    author: Joi.string().required(),
    description: Joi.string().trim().min(5).required(),
    price: Joi.number().min(0).required(),
    cover: Joi.string().valid("soft cover", "hard cover").required(),
  });

  return schema.validate(obj);
};

exports.validateUpdateBook = (obj) => {
  const schema = Joi.object({
    title: Joi.string().trim().min(3).max(250),
    author: Joi.string(),
    description: Joi.string().trim().min(5),
    price: Joi.number().min(0),
    cover: Joi.string().valid("soft cover", "hard cover"),
  });

  return schema.validate(obj);
};
