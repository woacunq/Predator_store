// ==============================
// ⚙️ SERVER.JS – Predator Store
// ==============================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";

import productRoutes from "./routes/productRoutes.js";

// Cấu hình biến môi trường
dotenv.config();

// Khởi tạo app Express
const app = express();

// Xử lý JSON và CORS
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Đường dẫn upload ảnh
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));

// Kết nối MySQL
connectDB();

// Routes
app.use("/api/products", productRoutes);

// Route mặc định
app.get("/", (req, res) => {
  res.send("Welcome to Predator Store API 🦾");
});

// Xử lý lỗi 404
app.use((req, res, next) => {
  res.status(404).json({ message: "API Not Found" });
});

// Lắng nghe cổng
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
