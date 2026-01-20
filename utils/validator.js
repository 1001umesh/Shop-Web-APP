import validation from "express-joi-validation"
import Joi from 'joi';

export const validator=validation.createValidator({});
export const productSchema=Joi.object({
    title:Joi.string().min(3).max(100).required(),
    detail:Joi.string().required(),
    price:Joi.number().required(),
    stock:Joi.number().required(),
    category:Joi.string().valid("men",'women','child',"food").required(),
    brand:Joi.string().valid("nike","samsung","kfc","apple").required()
});
export const registerSchema=Joi.object({
    username:Joi.string().min(8).max(100).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(10).max(15).required(),
    bio:Joi.string().required()
});
export const loginSchema=Joi.object({
    email:Joi.string().email().required(),
    password:Joi.string().min(10).max(15).required(),
});