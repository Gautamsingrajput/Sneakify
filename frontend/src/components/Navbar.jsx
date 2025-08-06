import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { UserContext } from '../context/UserContext';

const Navbar = () => {
  const { isLogged, user, logout, cartCount } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex bg-neutral-900 h-20 items-center text-white justify-between px-5 py-2">
      <h1 className="text-3xl font-light">Sneakify</h1>

      <ul className="flex gap-6 font-light">
        <li className='hover:inset-ring-1 inset-ring-blue-400 px-3 py-2 rounded'><Link to="/">Home</Link></li>
        <li className='hover:inset-ring-1 inset-ring-blue-400 px-3 py-2 rounded'><Link to="/products">Products</Link></li>
        <li className='hover:inset-ring-1 inset-ring-blue-400 px-3 py-2 rounded'><Link to="/contact">Contact Us</Link></li>
        <li className='hover:inset-ring-1 inset-ring-blue-400 px-3 py-2 rounded'><Link to="/about">About Us</Link></li>
      </ul>

      <div className="flex items-center gap-8 relative">
        {isLogged && (
          <Link
            to="/orders"
            className="text-gray-300 text-sm font-medium hover:inset-ring-1 inset-ring-blue-400 px-3 py-2 rounded"
          >
            Orders
          </Link>
        )}

        <Link to="/cart" className="relative hover:inset-ring-1 inset-ring-blue-400 p-3 rounded-full">
          <ShoppingCart className="w-6 h-6 text-white hover:text-gray-300" />
          {cartCount > 0 && (
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
          )}
        </Link>

        {isLogged ? (
          <div className="flex flex-col gap-1 items-end">
            <button
              onClick={handleLogout}
              className="px-4 py-2 hover:inset-ring-3 inset-ring-red-300 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
            >
              Logout
            </button>
            <p className="text-xs">Welcome, {user?.name}</p>
          </div>
        ) : (
          <Link
            to="/login"
            className="px-4 py-2 bg-zinc-700 text-white hover:inset-ring-1 inset-ring-blue-400 rounded-md hover:bg-gray-800 transition"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
