import Joi from "joi";

const categories = [
  "Electronics",
  "Clothing",
  "Shoes",
  "Books",
  "Accessories",
  "Other",
];

const productSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    "any.required": "Name is required",
    "string.empty": "Name is required",
  }),
  description: Joi.string().trim().allow("").default(""),
  price: Joi.number().min(0).required().messages({
    "any.required": "Price is required",
    "number.base": "Price must be a valid number",
    "number.min": "Price must be a non-negative number",
  }),
  category: Joi.string()
    .valid(...categories)
    .default("Other")
    .messages({
      "any.only": `Category must be one of: ${categories.join(", ")}`,
    }),
  inStock: Joi.boolean().default(true),
});

const productUpdateSchema = Joi.object({
  name: Joi.string().trim().messages({
    "string.empty": "Name is required",
  }),
  description: Joi.string().trim().allow(""),
  price: Joi.number().min(0).messages({
    "number.base": "Price must be a valid number",
    "number.min": "Price must be a non-negative number",
  }),
  category: Joi.string()
    .valid(...categories)
    .messages({
      "any.only": `Category must be one of: ${categories.join(", ")}`,
    }),
  inStock: Joi.boolean(),
}).min(1);

const validateProduct = (payload) => {
  return productSchema.validate(payload, {
    abortEarly: false,
    stripUnknown: true,
  });
};

const validateProductUpdate = (payload) => {
  return productUpdateSchema.validate(payload, {
    abortEarly: false,
    stripUnknown: true,
  });
};

export { validateProduct, validateProductUpdate };
