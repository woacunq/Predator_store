// =======================================
// 🎮 PRODUCT CONTROLLER
// =======================================

import  db   from "../config/db.js";

// 🧾 Lấy toàn bộ sản phẩm
export const getAllProducts = (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    res.json(results);
  });
};

// 🔍 Lấy sản phẩm theo ID
export const getProductById = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM products WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    if (result.length === 0)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(result[0]);
  });
};

// ➕ Thêm sản phẩm
export const createProduct = (req, res) => {
  const { name, description, price, image, brand_id, category_id } = req.body;
  const sql =
    "INSERT INTO products (name, description, price, image, brand_id, category_id) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(
    sql,
    [name, description, price, image, brand_id, category_id],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Lỗi thêm sản phẩm" });
      res.status(201).json({ id: result.insertId, message: "Thêm thành công" });
    }
  );
};

// ✏️ Cập nhật sản phẩm
export const updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, description, price, image, brand_id, category_id } = req.body;
  const sql =
    "UPDATE products SET name=?, description=?, price=?, image=?, brand_id=?, category_id=? WHERE id=?";
  db.query(
    sql,
    [name, description, price, image, brand_id, category_id, id],
    (err) => {
      if (err) return res.status(500).json({ message: "Lỗi cập nhật sản phẩm" });
      res.json({ message: "Cập nhật thành công" });
    }
  );
};

// 🗑️ Xóa sản phẩm
export const deleteProduct = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM products WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ message: "Lỗi xóa sản phẩm" });
    res.json({ message: "Đã xóa sản phẩm" });
  });
};
