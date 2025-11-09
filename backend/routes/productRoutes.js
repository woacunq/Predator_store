// ====================================
// 🛒 PRODUCT ROUTES – Predator Store
// ====================================

import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Lấy tất cả sản phẩm
router.get("/", getAllProducts);

// Lấy chi tiết sản phẩm theo ID
router.get("/:id", getProductById);

// Thêm sản phẩm mới
router.post("/", createProduct);

// Cập nhật sản phẩm
router.put("/:id", updateProduct);

// Xóa sản phẩm
router.delete("/:id", deleteProduct);

export default router;

