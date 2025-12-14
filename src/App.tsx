import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProductCatalog from './components/ProductCatalog';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';

function AppContent() {
  const { user, loading } = useAuth();
  const [showAdmin, setShowAdmin] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="animate-pulse text-slate-600">Loading...</div>
      </div>
    );
  }

  if (showAdmin) {
    if (!user) {
      return (
        <div>
          <button
            onClick={() => setShowAdmin(false)}
            className="absolute top-4 left-4 px-4 py-2 text-slate-600 hover:text-slate-900 bg-white rounded-lg shadow-sm border border-slate-200 transition-colors z-50"
          >
            Back to Catalog
          </button>
          <AdminLogin />
        </div>
      );
    }
    return <AdminPanel />;
  }

  return (
    <div>
      <ProductCatalog onAdminAccess={() => setShowAdmin(true)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
