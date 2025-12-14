import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase, Category, Product } from '../lib/supabase';
import { MessageCircle, Search, Filter, X, Package } from 'lucide-react';

const WHATSAPP_NUMBER = '9779806754600';

interface ProductCatalogProps {
  onAdminAccess: () => void;
}

export default function ProductCatalog({ onAdminAccess }: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<number | null>(null);

  const filterProducts = useCallback(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category_id === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchQuery]);

  useEffect(() => {
    const initializeData = async () => {
      try {
        setLoading(true);
        setError(null);
        await Promise.all([loadCategories(), loadProducts()]);
      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Failed to load data. Please check your database connection.');
      } finally {
        setLoading(false);
      }
    };
    
    initializeData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    if (error) {
      throw new Error(`Failed to load categories: ${error.message}`);
    }
    if (data) setCategories(data);
  };

  const loadProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(*)')
      .order('created_at', { ascending: false });
    if (error) {
      throw new Error(`Failed to load products: ${error.message}`);
    }
    if (data) setProducts(data);
  };

  const sendWhatsAppMessage = (product: Product) => {
    const priceInfo = product.price !== null
      ? `Price: NPR ${product.price}`
      : 'I would like to know the price for this product.';

    const message = `Hello! I'm interested in:\n\nProduct: ${product.name}\n${priceInfo}\n\nCould you please provide more information?\n\nनमस्ते, म यो सामानको मूल्य जान्न चाहन्छु। कृपया यसको बारेमा थप जानकारी दिन सक्नुहुन्छ?`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleTitleClick = () => {
    clickCountRef.current += 1;

    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current === 5) {
      onAdminAccess();
      clickCountRef.current = 0;
      return;
    }

    clickTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1
                className="text-3xl font-bold text-slate-900 cursor-pointer select-none"
                onClick={handleTitleClick}
              >
                Guransh Collection Panthi-Galli Pokhara
                Whatsapp: 9806754600
              </h1>
              <p className="text-slate-600 mt-1">Browse our collection of amazing products</p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent bg-white"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside
            className={`lg:w-64 ${
              showFilters ? 'block' : 'hidden lg:block'
            } bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit sticky top-32`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Categories</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden text-slate-600 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setShowFilters(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                All Products
                <span className="float-right text-sm opacity-75">
                  {products.length}
                </span>
              </button>

              {categories.map((category) => {
                const count = products.filter((p) => p.category_id === category.id).length;
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setShowFilters(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {category.name}
                    <span className="float-right text-sm opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-slate-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </div>

            {loading ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
                <p className="text-slate-500 text-lg">Loading products...</p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-xl shadow-sm border border-red-200 p-12 text-center">
                <p className="text-red-500 text-lg mb-4">{error}</p>
                <p className="text-slate-500 text-sm mb-4">
                  This might be because the database tables haven't been created yet. 
                  Please run the database migrations first.
                </p>
                <div className="bg-slate-50 rounded-lg p-4 mb-4 text-left text-xs">
                  <p className="font-semibold text-slate-700 mb-2">To fix this:</p>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600">
                    <li>Install Supabase CLI: <code className="bg-white px-1 rounded">npm install -g supabase</code></li>
                    <li>Login: <code className="bg-white px-1 rounded">supabase login</code></li>
                    <li>Link project: <code className="bg-white px-1 rounded">supabase link --project-ref YOUR_PROJECT_REF</code></li>
                    <li>Run migrations: <code className="bg-white px-1 rounded">supabase db push</code></li>
                  </ol>
                </div>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    Retry
                  </button>
                  <button
                    onClick={onAdminAccess}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Access Admin Panel
                  </button>
                </div>
              </div>
            ) : filteredProducts.length === 0 && products.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Welcome to Guransh Store!</h3>
                <p className="text-slate-500 text-sm mb-4">
                  This catalog is ready to use. Add some products through the admin panel to get started.
                </p>
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <p className="text-slate-600 text-sm mb-2">
                    <strong>First time setup:</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 text-xs text-left">
                    <li>Make sure database is set up (run migrations if needed)</li>
                    <li>Click "Admin Access" below to create your admin account</li>
                    <li>Add categories and products</li>
                    <li>Share your store with customers!</li>
                  </ol>
                </div>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={onAdminAccess}
                    className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    Admin Access
                  </button>
                </div>
                <p className="text-slate-400 text-xs mt-4">
                  Alternative: Click the "Guransh Store" title 5 times quickly
                </p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                <Search className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No Results Found</h3>
                <p className="text-slate-500">
                  No products match your current search or filter criteria.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-4 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="aspect-square overflow-hidden bg-slate-100">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">
                          {product.name}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-sm line-clamp-2 mb-3">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-slate-900">
                          {product.price !== null ? `NPR ${product.price}` : 'Price on request'}
                        </span>
                        {product.categories && (
                          <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                            {product.categories.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-6 p-6">
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={selectedProduct.image_url}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">
                      {selectedProduct.name}
                    </h2>
                    {selectedProduct.categories && (
                      <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                        {selectedProduct.categories.name}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <p className="text-slate-600 mb-6 flex-1">{selectedProduct.description}</p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <span className="text-slate-600">Price</span>
                    <span className="text-3xl font-bold text-slate-900">
                      {selectedProduct.price !== null ? `NPR ${selectedProduct.price}` : 'On request'}
                    </span>
                  </div>

                  <button
                    onClick={() => sendWhatsAppMessage(selectedProduct)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                  >
                    <MessageCircle className="w-6 h-6" />
                    {selectedProduct.price !== null ? 'Contact on WhatsApp' : 'Ask for Price on WhatsApp'}
                  </button>

                  <p className="text-center text-sm text-slate-500">
                    {selectedProduct.price !== null
                      ? 'Click to send us a message on WhatsApp'
                      : 'Click to inquire about pricing on WhatsApp'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
