import express from "express";
import { adminAuthrity, validateUser } from "../middleware/middleware.js";
import {
  createProduct,
  deleteProduct,
  getProduct,
  updateProduct,
} from "../controller/productController.js";

const productRoutes = express.Router();

productRoutes.post("/addPorduct", validateUser, adminAuthrity, createProduct);

productRoutes.put("/updateProduct/:id", validateUser, adminAuthrity, updateProduct);

productRoutes.delete(
  "/deletedProduct/:id",
  validateUser,
  adminAuthrity,
  deleteProduct,
);

productRoutes.delete("/getProduct", validateUser, getProduct);
export { productRoutes };
