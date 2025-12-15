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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <header className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-10 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <h1
                className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent cursor-pointer select-none"
                onClick={handleTitleClick}
              >
                Guransh Collection Panthi-Galli Pokhara
                Whatsapp: 9806754600
              </h1>
              <p className="text-slate-600 mt-1 text-sm sm:text-base">Browse our collection of amazing products</p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-lg hover:from-slate-800 hover:to-slate-700 transition-all shadow-lg text-sm sm:text-base"
            >
              <Filter className="w-4 h-4 sm:w-5 sm:h-5" />
              Filters
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl bg-slate-50/50 focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all text-sm sm:text-base shadow-sm"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
          <aside
            className={`lg:w-64 ${
              showFilters ? 'block' : 'hidden lg:block'
            } bg-white rounded-xl shadow-lg border border-slate-200/60 p-4 sm:p-6 h-fit sticky top-28 lg:top-32`}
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

            <div className="space-y-1.5 sm:space-y-2">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setShowFilters(false);
                }}
                className={`w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-all text-sm sm:text-base font-medium ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:shadow-sm'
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
                    className={`w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-all text-sm sm:text-base font-medium ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-md'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:shadow-sm'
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
              <div className="bg-white rounded-xl shadow-lg border border-slate-200/60 p-6 sm:p-8 lg:p-12 text-center">
                <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-full w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Package className="w-10 h-10 sm:w-12 sm:h-12 text-slate-400" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 mb-2 sm:mb-3">Welcome to Guransh Store!</h3>
                <p className="text-slate-500 text-sm sm:text-base mb-4 sm:mb-6 max-w-md mx-auto">
                  This catalog is ready to use. Add some products through the admin panel to get started.
                </p>
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 max-w-md mx-auto">
                  <p className="text-slate-600 text-sm sm:text-base mb-2 font-semibold">
                    First time setup:
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 text-xs sm:text-sm text-left">
                    <li>Make sure database is set up (run migrations if needed)</li>
                    <li>Click "Admin Access" below to create your admin account</li>
                    <li>Add categories and products</li>
                    <li>Share your store with customers!</li>
                  </ol>
                </div>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={onAdminAccess}
                    className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-lg hover:from-slate-800 hover:to-slate-700 transition-all shadow-lg transform hover:scale-105 text-sm sm:text-base font-medium"
                  >
                    Admin Access
                  </button>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm mt-3 sm:mt-4">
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
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3 lg:gap-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-sm border border-slate-200/60 overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300 group cursor-pointer transform hover:-translate-y-1"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-2 sm:p-3 lg:p-4">
                      <div className="mb-1">
                        <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-slate-900 group-hover:text-slate-700 transition-colors line-clamp-2 leading-tight">
                          {product.name}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-xs line-clamp-2 mb-1.5 sm:mb-2 leading-tight">
                        {product.description}
                      </p>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs sm:text-sm lg:text-base font-bold text-slate-900 truncate">
                          {product.price !== null ? `NPR ${product.price.toLocaleString()}` : 'Price on request'}
                        </span>
                        {product.categories && (
                          <span className="text-xs px-1.5 py-0.5 bg-slate-100 text-slate-700 rounded-full truncate self-start">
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
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-3 sm:p-4 z-50"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-3 sm:gap-6 p-3 sm:p-6">
              <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
                <img
                  src={selectedProduct.image_url}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
                      {selectedProduct.name}
                    </h2>
                    {selectedProduct.categories && (
                      <span className="inline-block px-2 sm:px-3 py-1 bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 rounded-full text-xs sm:text-sm font-medium">
                        {selectedProduct.categories.name}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>

                <p className="text-slate-600 mb-4 sm:mb-6 flex-1 text-sm sm:text-base">{selectedProduct.description}</p>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between p-3 sm:p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg">
                    <span className="text-slate-600 text-sm sm:text-base">Price</span>
                    <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
                      {selectedProduct.price !== null ? `NPR ${selectedProduct.price.toLocaleString()}` : 'On request'}
                    </span>
                  </div>

                  <button
                    onClick={() => sendWhatsAppMessage(selectedProduct)}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 sm:py-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                  >
                    <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                    {selectedProduct.price !== null ? 'Contact on WhatsApp' : 'Ask for Price on WhatsApp'}
                  </button>

                  <p className="text-center text-xs sm:text-sm text-slate-500">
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
