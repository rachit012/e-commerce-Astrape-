import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <nav className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-indigo-400">ShopSphere</Link>
          <div className="flex items-center space-x-6 text-lg">
            {userInfo ? (
              <>
                <span className="text-gray-300">Hi, {userInfo.name}</span>
                <button onClick={handleLogout} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md transition-colors">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-indigo-400 transition-colors">Login</Link>
                <Link to="/signup" className="hover:text-indigo-400 transition-colors">Sign Up</Link>
              </>
            )}
            <Link to="/cart" className="relative px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;