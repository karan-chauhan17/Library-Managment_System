// Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Book, Bell, ChevronDown, User, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // TODO: Replace with POST /api/auth/logout
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white border-b border-slate-200 h-16 w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-between items-center justify-between">
        
        {/* Left: Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-[#2b4bf2] text-white p-1.5 rounded-lg flex items-center justify-center">
              <Book className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">LibraryHub</span>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex space-x-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              isActive('/') ? 'text-[#2b4bf2]' : 'text-slate-600 hover:text-[#2b4bf2]'
            }`}
          >
            Home
          </Link>
          <Link
            to="/books"
            className={`text-sm font-medium transition-colors ${
              isActive('/books') ? 'text-[#2b4bf2]' : 'text-slate-600 hover:text-[#2b4bf2]'
            }`}
          >
            Browse Books
          </Link>
          {user && (
            <Link
              to="/borrowed"
              className={`text-sm font-medium transition-colors ${
                isActive('/borrowed') ? 'text-[#2b4bf2]' : 'text-slate-600 hover:text-[#2b4bf2]'
              }`}
            >
              My Borrowed Books
            </Link>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              {/* Notification Bell */}
              <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors">
                <span className="sr-only">View notifications</span>
                <Bell className="w-5 h-5 text-slate-600" />
              </button>

              {/* User Avatar Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 focus:outline-none p-1 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200"
                  />
                  <span className="text-sm font-medium text-slate-700 hidden sm:inline">{user.name}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-slate-800 truncate">{user.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <User className="w-4 h-4 mr-2.5 text-slate-500" />
                      Profile
                    </Link>

                    {/* Always visible for simulation & review, allow toggle to admin */}
                    <Link
                      to="/admin"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <ShieldAlert className="w-4 h-4 mr-2.5 text-slate-500" />
                      Admin Dashboard
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4 mr-2.5" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-700 hover:text-[#2b4bf2] px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm font-medium bg-[#2b4bf2] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}
