import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Diamond, ShoppingCart, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#2A2A2A] bg-[#0F0F0F]/95 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="border border-[#2A2A2A] p-2 rounded-xl bg-[#1A1A1A] group-hover:border-[#D4AF37] transition-colors duration-300">
              <Diamond className="h-6 w-6 text-[#D4AF37]" strokeWidth={1.5} />
            </div>
            <span className="text-2xl font-serif font-semibold tracking-[0.14em] text-[#D4AF37] group-hover:text-[#F1C40F] transition-colors duration-300">
              Shiv Gems
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-xs uppercase tracking-[0.14em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors">Home</Link>
            <Link to="/products" className="text-xs uppercase tracking-[0.14em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors">Collections</Link>
            <Link to="/about" className="text-xs uppercase tracking-[0.14em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors">Maison</Link>
            <Link to="/contact" className="text-xs uppercase tracking-[0.14em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors">Concierge</Link>

            <div className="flex items-center space-x-6 pl-6 border-l border-[#2A2A2A]">
              {isAuthenticated ? (
                <div className="flex items-center space-x-6">
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors">
                      Admin
                    </Link>
                  )}
                  <div className="flex items-center space-x-2 text-white">
                    <div className="bg-[#1E1E1E] border border-[#2A2A2A] p-1.5 rounded-full">
                      <User className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium truncate max-w-[100px] text-[#B0B0B0]">{user?.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-[#B0B0B0] hover:text-[#D4AF37] transition-colors"
                    aria-label="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center space-x-2 text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors"
                >
                  <User className="h-5 w-5" />
                  <span>Sign In</span>
                </Link>
              )}

              <Link
                to="/cart"
                className="relative p-2 text-[#B0B0B0] hover:text-[#D4AF37] transition-colors group"
                aria-label={`View cart (${totalItems} items)`}
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-[#D4AF37] text-[#0F0F0F] text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center transform scale-100 group-hover:scale-110 transition-transform">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div className="flex items-center md:hidden gap-5">
            <Link to="/cart" className="relative text-[#B0B0B0]">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#0F0F0F] text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="text-[#D4AF37] focus:outline-none">
              {mobileOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? 'max-h-96 border-t border-[#2A2A2A] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#1A1A1A] backdrop-blur-md px-6 py-6 space-y-4 shadow-xl">
          {[
            { to: '/', label: 'Home' },
            { to: '/products', label: 'Collections' },
            { to: '/about', label: 'Maison' },
            { to: '/contact', label: 'Concierge' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="block text-lg font-medium text-[#B0B0B0] hover:text-[#D4AF37] transition-colors"
            >
              {label}
            </Link>
          ))}
          <div className="pt-4 border-t border-[#2A2A2A]">
            {isAuthenticated ? (
              <div className="space-y-4">
                {user?.role === 'admin' && (
                  <Link to="/admin" onClick={() => setMobileOpen(false)} className="block text-lg font-medium text-[#D4AF37]">Admin Panel</Link>
                )}
                <div className="text-sm text-[#B0B0B0]">Signed in as {user?.email}</div>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block text-lg font-medium text-[#D4AF37] w-full text-left"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-lg font-medium text-[#D4AF37]">Sign In / Register</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
