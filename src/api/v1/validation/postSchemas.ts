import Joi from "joi";

// Post operation schemas organized by request part
export const postSchemas = {
    // POST /posts - Create new post
    create: {
        body: Joi.object({
            name: Joi.string().min(2).max(80).required().messages({
                "any.required": '"name" is required',
                "string.empty": '"name" cannot be empty',
                "string.min": '"name" length must be at least 2 characters long',
                "string.max": '"name" length must be less than or equal to 80 characters long',
                "string.base": '"name" must be a string'
            }),
            sku: Joi.string().pattern(/^[A-Z]{3}\d{4}$/).required().messages({
                "any.required": '"sku" is required',
                "string.pattern.base": '"sku" must be in the format XXX0000 (3 uppercase letters followed by 4 digits)',
                "string.base": '"sku" must be a string'
            }),
            quantity: Joi.number().integer().min(0).required().messages({
                "number.min": '"quantity" must be greater than or equal to 0',
                "number.integer": '"quantity" must be an integer"',
                "any.required": '"quantity" is required'
            }),
            price: Joi.number().integer().min(0).precision(2).required().messages({
                "number.min": '"price" must be greater than or equal to 0',
                "number.integer": '"price" must be an integer"',
                "any.required": '"price" is required'
            }),
            category: Joi.string().valid("electronics", "clothing", "food", "tools", "other").required().messages({
                "string.valid": '"category" must be one of [electronics, clothing, food, tools, other]',
                "any.required": '"category" is required',
            })
        }),
    },
    // PUT /posts/:id - Update existing post
    update: {
        body: Joi.object({
            name: Joi.string().min(2).max(80).messages({
                "string.min": '"name" length must be at least 2 characters long',
                "string.max": '"name" length must be less than or equal to 80 characters long',
                "string.base": '"name" must be a string'
            }),
            quantity: Joi.number().integer().min(0).messages({
                "number.min": '"quantity" must be greater than or equal to 0',
                "number.integer": '"quantity" must be an integer"',
            }),
            price: Joi.number().integer().min(0).precision(2).messages({
                "number.min": '"price" must be greater than or equal to 0',
                "number.integer": '"price" must be an integer"',
            }),
            category: Joi.string().valid("electronics", "clothing", "food", "tools", "other").messages({
                "string.valid": '"category" must be one of [electronics, clothing, food, tools, other]',
            })
        }),
    },
    // validate all the require fields when calling an event by its id
    getById: {
        body: Joi.object({
            id: Joi.string().required()
        }),
    },
    // validate all the require fields when deleting an event by its id
    delete: {
        body: Joi.object({
            id: Joi.string().required()
        }),
    },
};