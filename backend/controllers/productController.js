const db = require("../db");

exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.addProduct = (req, res) => {
  const { product_name, category, quantity, price } = req.body;
  const sql = "INSERT INTO products (product_name, category, quantity, price) VALUES (?, ?, ?, ?)";
  db.query(sql, [product_name, category, quantity, price], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Product added successfully!" });
  });
};

exports.deleteProduct = (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM products WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Product deleted successfully!" });
  });
};