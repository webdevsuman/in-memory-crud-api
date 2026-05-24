import { generateProductId, products } from "../utils/productStore.js";

class Product {
  static create(payload) {
    const now = new Date().toISOString();
    const product = {
      _id: generateProductId(),
      ...payload,
      createdAt: now,
      updatedAt: now,
    };

    products.push(product);
    return product;
  }

  static find(filter = {}) {
    if (filter.category) {
      return products.filter((product) => product.category === filter.category);
    }

    return products;
  }

  static findById(id) {
    return products.find((product) => product._id === id) || null;
  }

  static findByIdAndUpdate(id, payload) {
    const product = this.findById(id);

    if (!product) {
      return null;
    }

    const nextProduct = {
      ...product,
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    const productIndex = products.findIndex((item) => item._id === id);
    products[productIndex] = nextProduct;

    return nextProduct;
  }

  static findByIdAndDelete(id) {
    const productIndex = products.findIndex((product) => product._id === id);

    if (productIndex === -1) {
      return null;
    }

    const [deletedProduct] = products.splice(productIndex, 1);
    return deletedProduct;
  }
}

export default Product;
