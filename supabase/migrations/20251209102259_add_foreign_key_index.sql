/*
  # Add Index for Foreign Key

  1. Performance Optimization
    - Add index on `products.category_id` to optimize queries that join products with categories
    - This improves performance for filtering products by category
    - Enhances overall query performance when displaying products with their categories
  
  2. Security Enhancement
    - Addresses the unindexed foreign key security warning
    - Prevents potential performance-based denial of service from slow queries
*/

-- Add index on category_id foreign key in products table
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
