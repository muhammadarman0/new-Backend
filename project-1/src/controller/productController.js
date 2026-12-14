import Product from "../model/productModel.js";
import { succesRes } from "../utils/success.js";

const createProduct = async (req, res, next) => {
  try {
    const body = req.body;

    if (!body.title || !body.price || !body.description) {
      throw new Error("all field are required");
    }
    const product = new Product({ ...body, createdBy: req.user.id });

    if (product) {
      await product.save();
    }
    return succesRes(
      200,
      true,
      `product add successfully `,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateDetail = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(id, updateDetail, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      throw new Error("Product not found");
    }

    return succesRes(
      200,
      true,
      "Product updated successfully",
      updatedProduct,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleteProduct = await Product.findByIdAndDelete(id);

    return succesRes(
      200,
      true,
      `product deleted successfully `,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const body = req.body;
    const product = await Product.find(body);

    return succesRes(
      200,
      true,
      "Products fetched successfully",
      product,
      null,
      res,
    );
  } catch (error) {}
};

export { createProduct, updateProduct, deleteProduct, getProduct };
