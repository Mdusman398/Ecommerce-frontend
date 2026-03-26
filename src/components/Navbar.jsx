import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, Heart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { ProductContext } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useContext(CartContext);
  const { searchTerm, setSearchTerm } = useContext(ProductContext);
  const { authenticated, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/products');
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-[100]">
      {/* Top bar */}
      <div className="bg-slate-50 py-1.5 px-4 sm:px-12 flex justify-between items-center text-[11px] font-medium text-slate-800">
        <div className="flex gap-4">
          <Link to="/join-us" className="hover:text-black">Find a Store</Link>
          <span className="text-slate-300">|</span>
          <Link to="/contact-us" className="hover:text-black">Help</Link>
        </div>
        <div className="flex gap-4 items-center">
          {authenticated ? (
            <>
              <span>Hi, {user.firstName || user.name}</span>
              <span className="text-slate-300">|</span>
              <button onClick={logout} className="hover:text-black">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/join-us" className="hover:text-black">Join Us</Link>
              <span className="text-slate-300">|</span>
              <Link to="/login" className="hover:text-black">Sign In</Link>
            </>
          )}
          {user?.role === 'admin' && (
            <>
              <span className="text-slate-300">|</span>
              <Link to="/admin" className="text-black font-bold hover:underline">Admin Panel</Link>
            </>
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-12 h-16 flex justify-between items-center bg-white">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 group">
          <svg className="w-16 h-16 transition-transform group-hover:scale-105" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" />
          </svg>
        </Link>

        {/* Desktop Categories */}
        <div className="hidden lg:flex gap-8 font-semibold text-sm tracking-wide">
          <Link to="/products" className="hover:border-b-2 border-black pb-1">New & Featured</Link>
          <Link to="/products?category=Men" className="hover:border-b-2 border-black pb-1">Men</Link>
          <Link to="/products?category=Women" className="hover:border-b-2 border-black pb-1">Women</Link>
          <Link to="/products?category=Kids" className="hover:border-b-2 border-black pb-1">Kids</Link>
          <Link to="/products" className="hover:border-b-2 border-black pb-1">Sale</Link>
          <Link to="/products" className="hover:border-b-2 border-black pb-1">SNKRS</Link>
        </div>

        {/* Right side icons & search */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search bar Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-black cursor-pointer">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-100 hover:bg-slate-200 focus:bg-white rounded-full py-2 pl-10 pr-4 w-44 focus:outline-none focus:ring-1 focus:ring-slate-300 transition-all font-medium text-sm"
            />
          </form>

          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors hidden sm:block">
            <Heart size={24} />
          </button>
          
          <Link to="/cart" className="p-2 hover:bg-slate-100 rounded-full transition-colors relative group">
            <ShoppingBag size={24} className="group-hover:scale-105 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute bottom-1 right-1 bg-black text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white fixed inset-0 z-[1001] px-8 py-12 flex flex-col gap-6 animate-in slide-in-from-right duration-300">
          <div className="flex justify-between items-center mb-8">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" /></svg>
            </Link>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-slate-100 rounded-full"><X size={24} /></button>
          </div>
          
          <div className="flex flex-col gap-6 text-2xl font-bold">
            <Link to="/products" onClick={() => setIsMenuOpen(false)}>New & Featured</Link>
            <Link to="/products?category=Men" onClick={() => setIsMenuOpen(false)}>Men</Link>
            <Link to="/products?category=Women" onClick={() => setIsMenuOpen(false)}>Women</Link>
            <Link to="/products?category=Kids" onClick={() => setIsMenuOpen(false)}>Kids</Link>
            <Link to="/products" onClick={() => setIsMenuOpen(false)} className="text-red-600">Sale</Link>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-8 flex flex-col gap-4 text-slate-600 font-medium">
            <Link to="/join-us" onClick={() => setIsMenuOpen(false)}>Find a Store</Link>
            <Link to="/contact-us" onClick={() => setIsMenuOpen(false)}>Help</Link>
            {!authenticated ? (
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-black">Sign In</Link>
            ) : (
              <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-left text-black">Sign Out</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
