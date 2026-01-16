import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/GeneralContext';

const Navbar = () => {
  const { user, logout, token, toggleTheme, theme } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-slate-300 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <span className="tracking-wide">🚀 Empower your workflow — Hire talent or find gigs fast</span>
            <div className="hidden md:flex gap-4 text-xs">
              <a href="#help" className="hover:text-white transition">Help Center</a>
              <span>•</span>
              <a href="#support" className="hover:text-white transition">Support</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl hover:scale-105 transition-transform">
              <span className="text-3xl">💼</span>
              <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">FreelanceHub</span>
            </Link>

            {/* Desktop Navigation - Logged In */}
            {token && user && (
              <>
                <div className="hidden md:flex items-center gap-6 flex-1 ml-8">
                  {user.role === 'freelancer' && (
                    <>
                      <Link to="/freelancer/browse-jobs" className="text-white hover:text-blue-100 font-medium transition relative group">
                        Browse Jobs
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                      </Link>
                      <Link to="/freelancer/my-applications" className="text-white hover:text-blue-100 font-medium transition relative group">
                        My Applications
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                      </Link>
                      <Link to="/freelancer/profile" className="text-white hover:text-blue-100 font-medium transition relative group">
                        My Profile
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                      </Link>
                    </>
                  )}

                  {user.role === 'client' && (
                    <>
                      <Link to="/client/post-job" className="text-white hover:text-blue-100 font-medium transition relative group">
                        Post a Job
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                      </Link>
                      <Link to="/client/my-projects" className="text-white hover:text-blue-100 font-medium transition relative group">
                        My Projects
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                      </Link>
                      <Link to="/client/profile" className="text-white hover:text-blue-100 font-medium transition relative group">
                        My Profile
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                      </Link>
                    </>
                  )}

                  <Link to="/messages" className="text-white hover:text-blue-100 font-medium transition relative group">
                    💬 Messages
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                  </Link>
                  <Link to="/dashboard" className="text-white hover:text-blue-100 font-medium transition relative group">
                    📊 Dashboard
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all"></span>
                  </Link>
                </div>

                {/* User Menu */}
                <div className="hidden md:flex items-center ml-auto relative">
                  <button 
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full font-medium transition-all"
                  >
                    <span className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-sm font-bold">
                      {user.firstName?.charAt(0)}
                    </span>
                    <span>{user.firstName}</span>
                    <svg className={`w-4 h-4 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {userMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 border border-gray-100 dark:border-gray-700">
                      <Link to="/settings" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition">
                        ⚙️ Settings
                      </Link>
                      <button onClick={toggleTheme} className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition">
                        {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
                      </button>
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition">
                        🚪 Logout
                      </button>
                    </div>
                  )}
                </div>

                {/* Mobile Menu Button */}
                <button 
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="md:hidden flex flex-col gap-1.5 p-2"
                >
                  <span className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>
              </>
            )}

            {/* Auth Buttons - Not Logged In */}
            {!token && (
              <div className="flex items-center gap-3">
                <Link to="/login" className="px-6 py-2 rounded-full border-2 border-white/70 text-white font-semibold hover:bg-white/20 backdrop-blur-sm transition-all hover:-translate-y-0.5">
                  Sign In
                </Link>
                <Link to="/register" className="px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          {menuOpen && token && user && (
            <div className="md:hidden py-4 space-y-2 border-t border-white/20">
              {user.role === 'freelancer' && (
                <>
                  <Link to="/freelancer/browse-jobs" className="block text-white hover:text-blue-100 font-medium py-2">Browse Jobs</Link>
                  <Link to="/freelancer/my-applications" className="block text-white hover:text-blue-100 font-medium py-2">My Applications</Link>
                  <Link to="/freelancer/profile" className="block text-white hover:text-blue-100 font-medium py-2">My Profile</Link>
                </>
              )}
              {user.role === 'client' && (
                <>
                  <Link to="/client/post-job" className="block text-white hover:text-blue-100 font-medium py-2">Post a Job</Link>
                  <Link to="/client/my-projects" className="block text-white hover:text-blue-100 font-medium py-2">My Projects</Link>
                  <Link to="/client/profile" className="block text-white hover:text-blue-100 font-medium py-2">My Profile</Link>
                </>
              )}
              <Link to="/messages" className="block text-white hover:text-blue-100 font-medium py-2">Messages</Link>
              <Link to="/dashboard" className="block text-white hover:text-blue-100 font-medium py-2">Dashboard</Link>
              <Link to="/settings" className="block text-white hover:text-blue-100 font-medium py-2">Settings</Link>
              <button onClick={handleLogout} className="block w-full text-left text-white hover:text-blue-100 font-medium py-2">Logout</button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
