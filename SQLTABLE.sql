CREATE TABLE Users (
    id INT PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100), 
    name VARCHAR(100),
    role ENUM('admin', 'manager', 'staff'),
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)

CREATE TABLE Warehouse (
    id INT PRIMARY KEY,
    warehouseName VARCHAR(100),
    warehouseAddress VARCHAR(255),
    inventoryCount INT,
    capacity INT,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Inventory (
    id INT PRIMARY KEY,
    productName VARCHAR(100),
    quantity INT,
    description VARCHAR(255),
    type VARCHAR(100),
    price DECIMAL(10, 2),
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    warehouseID INT,
    FOREIGN KEY (warehouseID) REFERENCES Warehouse(id)
);