-- Create databases
CREATE DATABASE order_db;
CREATE DATABASE inventory_db;
CREATE DATABASE notification_db;

-- Switch to inventory_db
\c inventory_db;

-- Create table inventory
CREATE TABLE IF NOT EXISTS inventory (
    id SERIAL PRIMARY KEY,
    "itemId" VARCHAR(50) UNIQUE NOT NULL,
    "itemName" VARCHAR(255) NOT NULL,
    stock INT NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Insert sample data
INSERT INTO inventory ("itemId", "itemName", stock) VALUES
('ITEM-001', 'Laptop Dell XPS 13', 50),
('ITEM-002', 'Mouse Logitech MX Master', 100),
('ITEM-003', 'Keyboard Mechanical RGB', 75),
('ITEM-004', 'Monitor LG 27 inch', 30),
('ITEM-005', 'Headphone Sony WH-1000XM4', 45);
