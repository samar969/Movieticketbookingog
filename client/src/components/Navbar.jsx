import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Film, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 z-50 w-full transition-all duration-300 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-purple-600 p-2 rounded-lg shadow-[0_0_20px_rgba(147,51,234,0.4)] group-hover:scale-110 transition-transform">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter text-white">CINE<span className="text-purple-500">STREAM</span></span>
          </Link>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Movies</Link>
              <Link to="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Theatres</Link>
            </div>

            <div className="h-6 w-px bg-white/10 hidden md:block"></div>

            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link to="/profile" className="flex items-center gap-3 group bg-white/5 hover:bg-white/10 p-1 pr-4 rounded-full border border-white/5 transition-all">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-gray-200 group-hover:text-white">{user?.name}</span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="p-2.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-sm font-semibold text-gray-300 hover:text-white px-4 py-2 transition-colors">
                    Log in
                  </Link>
                  <Link to="/register" className="text-sm font-bold bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-xl transition-all shadow-[0_4px_20px_rgba(147,51,234,0.3)] hover:shadow-[0_4px_25px_rgba(147,51,234,0.5)] active:scale-95">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
