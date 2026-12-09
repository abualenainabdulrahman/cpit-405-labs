CREATE DATABASE IF NOT EXISTS cpit405_catalog CHARACTER SET utf8mb4;
USE cpit405_catalog;

CREATE TABLE IF NOT EXISTS products (
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(8,2) NOT NULL CHECK (price >= 0)
);

INSERT IGNORE INTO products (id, name, price) VALUES
    (1, 'Engine air filter', 45.00),
    (2, 'Front brake pads', 135.50),
    (3, 'Wiper blade', 36.00);
