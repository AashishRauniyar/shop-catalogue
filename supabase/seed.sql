-- Seed data for testing
-- Insert some sample categories
INSERT INTO categories (id, name) VALUES 
('f47ac10b-58cc-4372-a567-0e02b2c3d479', 'Electronics'),
('f47ac10b-58cc-4372-a567-0e02b2c3d480', 'Clothing'),
('f47ac10b-58cc-4372-a567-0e02b2c3d481', 'Books')
ON CONFLICT (id) DO NOTHING;

-- Insert some sample products
INSERT INTO products (id, name, description, price, image_url, category_id) VALUES 
('f47ac10b-58cc-4372-a567-0e02b2c3d482', 'Sample Phone', 'A great smartphone for everyday use', 15000, '/uploads/sample-phone.jpg', 'f47ac10b-58cc-4372-a567-0e02b2c3d479'),
('f47ac10b-58cc-4372-a567-0e02b2c3d483', 'Cotton T-Shirt', 'Comfortable cotton t-shirt', 500, '/uploads/sample-tshirt.jpg', 'f47ac10b-58cc-4372-a567-0e02b2c3d480'),
('f47ac10b-58cc-4372-a567-0e02b2c3d484', 'Programming Book', 'Learn programming fundamentals', 1200, '/uploads/sample-book.jpg', 'f47ac10b-58cc-4372-a567-0e02b2c3d481')
ON CONFLICT (id) DO NOTHING;