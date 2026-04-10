const Joi = require('joi');
const imageValidationSchema = Joi.object({
  filename:Joi.string().optional(), 
  url: Joi.string().optional().allow("",null)
});
module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),
        image: imageValidationSchema.optional(),
    }).required()
});

//review validation for the server side
module.exports.reviewSchema=Joi.object({
    review:Joi.object({
        rating:Joi.number().required().min(1).max(5),
        comment:Joi.string().required(),
    }).required(),
});