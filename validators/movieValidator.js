const Joi = require("joi");

exports.searchMovieSchema = Joi.object({
  query: Joi.string().min(3).required()
});
