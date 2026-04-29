import { Link } from 'react-router-dom';
import { ShoppingBag, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 glass backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center text-black font-bold text-xl shadow-[0_0_20px_rgba(34,211,238,0.5)] group-hover:shadow-[0_0_30px_rgba(34,211,238,0.8)] transition-shadow">
              L
            </div>
            <span className="text-2xl font-bold tracking-wider text-white">
              LUX<span className="text-accent-cyan">URY</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-accent-cyan transition-colors duration-200 uppercase tracking-widest text-sm font-medium">Home</Link>
            <a href="/#collection" className="text-gray-300 hover:text-accent-cyan transition-colors duration-200 uppercase tracking-widest text-sm font-medium">Shop</a>
            <Link to="/about" className="text-gray-300 hover:text-accent-cyan transition-colors duration-200 uppercase tracking-widest text-sm font-medium">About</Link>
            <Link to="/contact" className="text-gray-300 hover:text-accent-cyan transition-colors duration-200 uppercase tracking-widest text-sm font-medium">Contact</Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative text-gray-300 hover:text-white transition-colors group">
              <ShoppingBag className="w-6 h-6 group-hover:text-accent-cyan transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-purple text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400 hidden sm:block">Hey, {user.name}</span>
                <Button variant="outline" onClick={logout} className="px-4 py-2 text-sm hidden sm:flex">
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </Button>
                <button onClick={logout} className="sm:hidden text-gray-300 hover:text-accent-purple transition-colors">
                  <LogOut className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <Button variant="primary" href="/auth" className="px-5 py-2.5 text-sm hidden sm:inline-flex">
                <User className="w-4 h-4 mr-2" /> Sign In
              </Button>
            )}
            
            {!user && (
              <Link to="/auth" className="sm:hidden text-gray-300 hover:text-white transition-colors group">
                <User className="w-6 h-6 group-hover:text-accent-cyan transition-colors" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
