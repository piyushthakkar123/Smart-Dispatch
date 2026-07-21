import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FaBox, FaChartLine, FaCoins, FaHouse, FaRightFromBracket, FaUser, FaWarehouse } from 'react-icons/fa6';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ admin = false }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const links = admin
    ? [
        ['/admin/dashboard', <FaHouse />, 'Dashboard'],
        ['/admin/customers', <FaUser />, 'Customers'],
        ['/admin/warehouses', <FaWarehouse />, 'Warehouses'],
        ['/admin/shipments', <FaBox />, 'Shipments'],
        ['/admin/cashback', <FaCoins />, 'Cashback'],
        ['/admin/analytics', <FaChartLine />, 'Analytics']
      ]
    : [
        ['/dashboard', <FaHouse />, 'Dashboard'],
        ['/orders', <FaBox />, 'Orders'],
        ['/cashback', <FaCoins />, 'Rewards'],
        ['/profile', <FaUser />, 'Profile']
      ];

  const signOut = () => {
    logout();
    navigate(admin ? '/admin/login' : '/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Smart Dispatch</div>
        {links.map(([to, icon, label]) => (
          <NavLink key={to} to={to} end className="side-link">
            {icon}<span>{label}</span>
          </NavLink>
        ))}
        <button className="side-link logout" onClick={signOut}><FaRightFromBracket /><span>Logout</span></button>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
