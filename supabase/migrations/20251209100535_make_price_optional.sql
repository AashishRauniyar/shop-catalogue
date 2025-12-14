/*
  # Make Product Price Optional

  1. Changes
    - Alter `products` table to make `price` column nullable
    - Remove default value from `price` column
    - Allow products to be created without a price
  
  2. Impact
    - Existing products with price values remain unchanged
    - New products can be created without specifying a price
    - Customers can inquire about pricing via WhatsApp for products without listed prices
*/

-- Make price nullable and remove default value
ALTER TABLE products ALTER COLUMN price DROP DEFAULT;
ALTER TABLE products ALTER COLUMN price DROP NOT NULL;