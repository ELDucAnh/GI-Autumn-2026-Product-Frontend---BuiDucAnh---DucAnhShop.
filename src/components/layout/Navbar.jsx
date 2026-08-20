import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { authApi } from '../../api/authApi';
import { useCartStore } from '../../store/cartStore';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuthStore();
  const cartTotalItems = useCartStore(state => state.getTotalItems());
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (e) {
      console.error(e);
    }
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-border">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-12 h-14 flex items-center justify-between">
        
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-black"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Left Menu */}
        <div className="hidden lg:flex items-center space-x-8 text-[13px] font-medium tracking-widest uppercase">
          <div className="group relative py-4">
            <Link to="/products" className="hover:text-gray-500">Shop ▾</Link>
            <div className="absolute top-full left-0 hidden group-hover:block w-48 bg-white border border-gray-border shadow-sm">
              <Link to="/products?category=T-Shirt" className="block px-4 py-3 hover:bg-gray-light">T-Shirts</Link>
              <Link to="/products?category=Shirt" className="block px-4 py-3 hover:bg-gray-light">Shirts</Link>
              <Link to="/products?category=Sweatpants" className="block px-4 py-3 hover:bg-gray-light">Sweatpants</Link>
              <Link to="/products?category=Jeans" className="block px-4 py-3 hover:bg-gray-light">Jeans</Link>
              <Link to="/products?category=Jacket" className="block px-4 py-3 hover:bg-gray-light">Jackets</Link>
              <Link to="/products" className="block px-4 py-3 hover:bg-gray-light border-t border-gray-border font-bold">All Products</Link>
            </div>
          </div>
          <Link to="/about" className="hover:text-gray-500">About Us</Link>
        </div>

        {/* Center Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 font-anton text-xl tracking-tight">
          DucAnhShop.
        </Link>

        {/* Right Icons */}
        <div className="flex items-center space-x-5 lg:space-x-6">
          <div className="relative">
            <button 
              className="text-black hover:text-gray-500"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <User size={18} />
            </button>
            {isUserMenuOpen && user && (
              <div className="absolute top-full mt-2 right-0 w-48 bg-white border border-gray-border shadow-sm text-sm">
                <div className="px-4 py-3 border-b border-gray-border text-gray-text">
                  Xin chào, <span className="text-black font-semibold">{user.name}</span>
                </div>
                <button className="w-full text-left px-4 py-3 hover:bg-gray-light">Tài khoản</button>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 hover:bg-gray-light text-red-500"
                >
                  Đăng xuất
                </button>
              </div>
            )}
          </div>

          <button className="text-black hover:text-gray-500 relative flex items-center">
            <Heart size={18} />
            <span className="ml-1 text-[11px] font-medium hidden sm:inline">0</span>
          </button>
          <Link to="/cart" className="text-black hover:text-gray-500 relative flex items-center">
            <ShoppingCart size={18} />
            <span className="ml-1 text-[11px] font-medium hidden sm:inline">{cartTotalItems}</span>
            {/* Show dot indicator on mobile if items > 0 */}
            {cartTotalItems > 0 && (
              <span className="absolute -top-1 -right-1 sm:hidden w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-border p-5 text-sm uppercase tracking-widest font-medium space-y-4">
          <Link to="/products" className="block hover:text-gray-500" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
          <Link to="/about" className="block hover:text-gray-500" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
        </div>
      )}
    </nav>
  );
};
