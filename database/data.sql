USE erp_system;

-- Default password is 'admin123'
INSERT INTO users (email, password, role, full_name) 
VALUES ('admin@erp.com', '$2a$10$X8O9.v9D8.aQ5QkZz1.Tee4u/Q5Z5y5j1y5.g3.z5/Q5Z5y5j1y5', 'ADMIN', 'Super Admin')
ON DUPLICATE KEY UPDATE email=email;

INSERT INTO products (sku, name, price, stock_quantity, reorder_level) 
VALUES ('PROD-001', 'Enterprise Server', 4999.00, 10, 2),
       ('PROD-002', 'Professional Laptop', 1299.00, 25, 5)
ON DUPLICATE KEY UPDATE sku=sku;
