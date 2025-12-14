import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing required Supabase environment variables. Please check your .env file.');
}

if (!supabaseUrl.startsWith('http')) {
  throw new Error('VITE_SUPABASE_URL must be a valid HTTP/HTTPS URL');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Category {
  id: string;
  name: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number | null;
  image_url: string;
  category_id: string | null;
  created_at: string;
  updated_at: string;
  categories?: Category;
}
