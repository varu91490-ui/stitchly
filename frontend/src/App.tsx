import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { CustomersPage } from './pages/CustomersPage';
import { CustomerDetailPage } from './pages/CustomerDetailPage';
import { OrdersPage } from './pages/OrdersPage';
import { NewOrderPage } from './pages/NewOrderPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { DeliveriesPage } from './pages/DeliveriesPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { ReportsPage } from './pages/ReportsPage';
import { GalleryPage } from './pages/GalleryPage';
import { FabricPage } from './pages/FabricPage';
import { MeasurementsPage } from './pages/MeasurementsPage';
import { InsightsPage } from './pages/InsightsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { InventoryPage } from './pages/InventoryPage';
import { PublicCataloguePage } from './pages/PublicCataloguePage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<LoginPage />} />
          <Route path="/catalog" element={<PublicCataloguePage />} />

          {/* Protected Application Workspace */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<DashboardPage />} />
              <Route path="customers" element={<CustomersPage />} />
              <Route path="customers/:id" element={<CustomerDetailPage />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="orders/new" element={<NewOrderPage />} />
              <Route path="orders/:id" element={<OrderDetailPage />} />
              <Route path="deliveries" element={<DeliveriesPage />} />
              <Route path="expenses" element={<ExpensesPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="gallery" element={<GalleryPage />} />
              <Route path="fabrics" element={<FabricPage />} />
              <Route path="measurements" element={<MeasurementsPage />} />
              <Route path="appointments" element={<AppointmentsPage />} />
              <Route path="inventory" element={<InventoryPage />} />
              <Route path="insights" element={<InsightsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
