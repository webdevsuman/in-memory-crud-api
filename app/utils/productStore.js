import { randomUUID } from "crypto";

const products = [];

const generateProductId = () => {
  return randomUUID();
};

export { products, generateProductId };
