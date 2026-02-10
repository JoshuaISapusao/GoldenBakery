import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LoginPage } from './pages/LoginPage';
import { MainLayout } from './components/Layout/MainLayout';
import { Dashboard } from './components/Dashboard';
import { POSPage } from './pages/POSPage';
import { ProductsPage } from './pages/ProductsPage';
import { IngredientList } from './components/IngredientList';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initialIngredients, initialBreads } from './data/initialData';
import { Ingredient, Sale, Bread } from './types';

type Page = 'dashboard' | 'pos' | 'products' | 'inventory' | 'reports' | 'settings';

function AppContent() {
  const { isAuthenticated, user } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [ingredients, setIngredients] = useLocalStorage<Ingredient[]>(
    'bakery_ingredients',
    initialIngredients
  );
  const [products, setProducts] = useLocalStorage<Bread[]>('bakery_products', initialBreads);
  const [sales, setSales] = useLocalStorage<Sale[]>('bakery_sales', []);

  // Force Cashier to POS
  if (isAuthenticated && user?.role === 'Cashier' && currentPage !== 'pos') {
    setCurrentPage('pos');
  }

  const handleSale = (updatedIngredients: Ingredient[], sale: Sale, updatedProducts: Bread[]) => {
    setIngredients(updatedIngredients);
    setProducts(updatedProducts);
    setSales([sale, ...sales]);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  // Determine what to render based on role
  const isCashier = user?.role === 'Cashier';

  return (
    <CartProvider>
      <MainLayout currentPage={currentPage} onNavigate={handleNavigate}>
        {/* Only render allowed pages based on role */}
        {!isCashier && currentPage === 'dashboard' && (
          <Dashboard ingredients={ingredients} sales={sales} />
        )}
        {(currentPage === 'pos' || isCashier) && (
          <POSPage
            key={products.length}
            breads={products}
            ingredients={ingredients}
            onSale={handleSale}
          />
        )}
        {!isCashier && currentPage === 'products' && <ProductsPage ingredientsList={ingredients} />}
        {!isCashier && currentPage === 'inventory' && (
          <IngredientList
            ingredients={ingredients}
            onUpdateIngredients={setIngredients}
          />
        )}
        {!isCashier && currentPage === 'reports' && <ReportsPage sales={sales} />}
        {!isCashier && currentPage === 'settings' && <SettingsPage />}
      </MainLayout>
    </CartProvider>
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
