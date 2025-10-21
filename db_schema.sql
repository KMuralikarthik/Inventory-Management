CREATE DATABASE IF NOT EXISTS inventory_db;
USE inventory_db;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100),
    category VARCHAR(50),
    quantity INT DEFAULT 0,
    price DECIMAL(10,2),
    date_added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);