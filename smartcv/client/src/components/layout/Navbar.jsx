import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, ChevronDown, LogOut, User, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <FileText size={16} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">
              Smart<span className="text-violet-600">CV</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/#features" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Features</a>
            <a href="/#templates" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Templates</a>
            <a href="/#how" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">How It Works</a>
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-violet-600 transition-colors"
                >
                  <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center text-violet-700 font-semibold text-xs">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  {user.name}
                  <ChevronDown size={14} />
                </button>
                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl border border-gray-100 shadow-lg py-1 animate-fade-in">
                    <Link to="/dashboard" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                      <LayoutDashboard size={15} /> Dashboard
                    </Link>
                    <Link to="/profile" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                      <User size={15} /> Profile
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm">Get Started Free</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 animate-fade-in">
          <a href="/#features" className="block text-sm text-gray-600 py-2">Features</a>
          <a href="/#templates" className="block text-sm text-gray-600 py-2">Templates</a>
          <a href="/#how" className="block text-sm text-gray-600 py-2">How It Works</a>
          {user ? (
            <>
              <Link to="/dashboard" className="block text-sm font-medium text-violet-600 py-2">Dashboard</Link>
              <button onClick={logout} className="block text-sm text-red-500 py-2">Sign Out</button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="btn-secondary text-sm flex-1 justify-center">Sign In</Link>
              <Link to="/register" className="btn-primary text-sm flex-1 justify-center">Get Started</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
