import { Link, Outlet, useNavigate } from 'react-router-dom';
import { FaTruckFast } from 'react-icons/fa6';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark app-navbar sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
            <FaTruckFast className="text-warning" /> Smart Dispatch
          </Link>
          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav"><span className="navbar-toggler-icon" /></button>
          <div id="nav" className="collapse navbar-collapse">
            <div className="navbar-nav ms-auto align-items-lg-center">
              <Link className="nav-link" to="/about">About</Link>
              <Link className="nav-link" to="/services">Services</Link>
              <Link className="nav-link" to="/contact">Contact</Link>
              {user ? (
                <>
                  <Link className="btn btn-warning ms-lg-2" to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}>Dashboard</Link>
                  <button className="btn btn-outline-light ms-lg-2" onClick={signOut}>Logout</button>
                </>
              ) : (
                <>
                  <Link className="nav-link" to="/login">Login</Link>
                  <Link className="btn btn-warning ms-lg-2" to="/register">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
}
