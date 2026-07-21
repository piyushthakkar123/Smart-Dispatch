import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import PublicLayout from './layouts/PublicLayout';
import AdminCashback from './pages/AdminCashback';
import AdminCustomers from './pages/AdminCustomers';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminShipments from './pages/AdminShipments';
import AdminWarehouses from './pages/AdminWarehouses';
import Analytics from './pages/Analytics';
import Cashback from './pages/Cashback';
import CustomerDashboard from './pages/CustomerDashboard';
import Home from './pages/Home';
import InfoPage from './pages/InfoPage';
import Login from './pages/Login';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Register from './pages/Register';
import ShipmentTracking from './pages/ShipmentTracking';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<InfoPage title="About Smart Dispatch" />} />
        <Route path="/services" element={<InfoPage title="Services" />} />
        <Route path="/contact" element={<InfoPage title="Contact" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Route>
      <Route element={<ProtectedRoute role="customer"><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<CustomerDashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:id" element={<ShipmentTracking />} />
        <Route path="/cashback" element={<Cashback />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      <Route element={<ProtectedRoute role="admin"><DashboardLayout admin /></ProtectedRoute>}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/warehouses" element={<AdminWarehouses />} />
        <Route path="/admin/shipments" element={<AdminShipments />} />
        <Route path="/admin/cashback" element={<AdminCashback />} />
        <Route path="/admin/analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
}
