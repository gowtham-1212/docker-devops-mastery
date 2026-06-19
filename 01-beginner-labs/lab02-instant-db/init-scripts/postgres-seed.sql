CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    price DECIMAL(10, 2)
);

INSERT INTO products (name, price) VALUES
('Docker Course', 49.99),
('Kubernetes Mastery', 99.00),
('Cloud Architecture', 149.50);
