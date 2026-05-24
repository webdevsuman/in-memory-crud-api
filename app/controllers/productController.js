import Product from "../models/Product.js";
import {
  validateProduct,
  validateProductUpdate,
} from "../utils/createProductSchema.js";

class ProductController {
  createProduct(req, res) {
    try {
      const { error, value } = validateProduct(req.body);

      if (error) {
        return res.status(400).json({
          status: false,
          message: "Validation failed",
          errors: error.details.map((detail) => detail.message),
        });
      }

      const data = Product.create(value);

      return res.status(201).json({
        status: true,
        message: "Product Created Successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  getProduct(req, res) {
    try {
      const filter = {};
      if (req.query.category) filter.category = req.query.category;

      const data = Product.find(filter);

      return res.status(200).json({
        status: true,
        message: "Product Fetched Successfully",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  getProductById(req, res) {
    try {
      const id = req.params.id;
      const data = Product.findById(id);

      if (!data) {
        return res.status(404).json({
          status: false,
          message: "Product Not Found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Single Product Fetched Successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  updateProductById(req, res) {
    try {
      const id = req.params.id;
      const { error, value } = validateProductUpdate(req.body);

      if (error) {
        return res.status(400).json({
          status: false,
          message: "Validation failed",
          errors: error.details.map((detail) => detail.message),
        });
      }

      const data = Product.findByIdAndUpdate(id, value);

      if (!data) {
        return res.status(404).json({
          status: false,
          message: "Product Not Found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Product Updated Successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  deleteProduct(req, res) {
    try {
      const id = req.params.id;
      const data = Product.findByIdAndDelete(id);

      if (!data) {
        return res.status(404).json({
          status: false,
          message: "Product Not Found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Product Deleted Successfully",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
}

export default new ProductController();
