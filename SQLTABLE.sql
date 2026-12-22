CREATE TABLE users (
    id INT PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100),
    name VARCHAR(100),
    role VARCHAR(7) CHECK (role IN ('admin', 'manager', 'staff')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE warehouse (
    id INT PRIMARY KEY,
    warehouse_name VARCHAR(100),
    warehouse_address VARCHAR(255),
    inventory_count INT,
    capacity INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inventory (
    id INT PRIMARY KEY,
    product_name VARCHAR(100),
    quantity INT,
    description VARCHAR(255),
    type VARCHAR(100),
    price DECIMAL(10, 2),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    warehouse_id INT REFERENCES warehouse(id)
);
