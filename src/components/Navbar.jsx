// =============================================================================
// Navbar.jsx - Top navigation bar with glassmorphism, auth, and dark mode toggle
// Features: Sticky top, mobile hamburger drawer, responsive, scroll effect
// =============================================================================

import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiUser,
  FiLogOut,
  FiHome,
  FiGrid,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled;

  // Track scroll for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  // Don't show Navbar on dashboard routes (DashboardLayout has its own top bar)
  if (location.pathname.startsWith('/dashboard')) return null;

  return (
    <>
      {/* ==================== DESKTOP & MOBILE TOP BAR ==================== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent shadow-none border-transparent'
            : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-md border-b border-gray-200/50 dark:border-slate-800/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* ---------- Logo ---------- */}
            <Link
              to="/"
              className={`flex items-center gap-2 text-2xl font-extrabold transition-all duration-300 ${
                isTransparent
                  ? 'text-white hover:text-green-200'
                  : 'text-green-700 dark:text-green-400 hover:text-green-600 dark:hover:text-green-300'
              }`}
            >
              <span className="text-3xl">🌾</span>
              <span className="hidden sm:inline tracking-tight">CropAdvisor</span>
              <span className="sm:hidden tracking-tight">CropAdv</span>
            </Link>

            {/* ---------- Desktop Navigation Links ---------- */}
            <div className="hidden md:flex items-center gap-1.5">
              <NavLink to="/" icon={FiHome} label="Home" currentPath={location.pathname} isTransparent={isTransparent} />
              {isAuthenticated && (
                <NavLink
                  to="/dashboard"
                  icon={FiGrid}
                  label="Dashboard"
                  currentPath={location.pathname}
                  isTransparent={isTransparent}
                />
              )}
            </div>

            {/* ---------- Desktop Right Section ---------- */}
            <div className="hidden md:flex items-center gap-3">
              {/* Dark mode toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-850'
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <FiSun className="w-5 h-5" />
                ) : (
                  <FiMoon className="w-5 h-5" />
                )}
              </button>

              {isAuthenticated ? (
                <>
                  {/* User info */}
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 ${
                    isTransparent
                      ? 'bg-white/10 text-white border-white/20'
                      : 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/50'
                  }`}>
                    <FiUser className="w-4.5 h-4.5" />
                    <span className="text-sm font-semibold">
                      {user?.name || 'User'}
                    </span>
                  </div>

                  {/* Logout button */}
                  <button
                    onClick={handleLogout}
                    className={`flex items-center gap-2 px-4.5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                      isTransparent
                        ? 'text-white hover:bg-white/10 border-white/20 hover:border-white/40'
                        : 'text-red-650 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 dark:border-red-900/50'
                    }`}
                  >
                    <FiLogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  {/* Login button */}
                  <Link
                    to="/login"
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                      isTransparent
                        ? 'text-white hover:bg-white/10 border-white/20 hover:border-white/45'
                        : 'text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/20 border-green-200 dark:border-green-900/50'
                    }`}
                  >
                    Login
                  </Link>

                  {/* Register button */}
                  <Link
                    to="/register"
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 ${
                      isTransparent
                        ? 'text-green-800 bg-white hover:bg-green-50'
                        : 'text-white bg-gradient-to-r from-green-600 to-green-500 hover:from-green-755 hover:to-green-600'
                    }`}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* ---------- Mobile: Dark Mode + Hamburger ---------- */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <FiSun className="w-5 h-5" />
                ) : (
                  <FiMoon className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
                aria-label="Open menu"
              >
                <FiMenu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ==================== MOBILE DRAWER OVERLAY ==================== */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ==================== MOBILE DRAWER ==================== */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <span className="text-lg font-bold text-green-700 dark:text-green-400">
            🌾 Menu
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close menu"
          >
            <FiX className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Drawer content */}
        <div className="p-4 space-y-2">
          {/* Nav links */}
          <MobileNavLink to="/" icon={FiHome} label="Home" onClick={() => setMobileOpen(false)} />
          {isAuthenticated && (
            <MobileNavLink
              to="/dashboard"
              icon={FiGrid}
              label="Dashboard"
              onClick={() => setMobileOpen(false)}
            />
          )}

          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-slate-700 my-4"></div>

          {/* Auth section */}
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <div className="w-10 h-10 rounded-full bg-green-200 dark:bg-green-800 flex items-center justify-center">
                  <FiUser className="w-5 h-5 text-green-700 dark:text-green-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-green-800 dark:text-green-300">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-500">
                    {user?.email || ''}
                  </p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors mt-2"
              >
                <FiLogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </>
          ) : (
            <div className="space-y-3">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-lg text-sm font-medium text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 border border-green-200 dark:border-green-800 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 shadow-md transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Spacer to prevent content from hiding behind fixed navbar (only for non-home pages) */}
      {!isHome && <div className="h-20"></div>}
    </>
  );
};

// =============================================================================
// NavLink - Desktop navigation link sub-component
// =============================================================================
const NavLink = ({ to, icon: Icon, label, currentPath, isTransparent }) => {
  const isActive = currentPath === to;
  return (
    <Link
      to={to}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
        isActive
          ? isTransparent
            ? 'text-white bg-white/20 backdrop-blur-sm'
            : 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
          : isTransparent
          ? 'text-green-50/80 hover:text-white hover:bg-white/10'
          : 'text-gray-600 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 hover:bg-gray-50 dark:hover:bg-slate-800'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </Link>
  );
};

// =============================================================================
// MobileNavLink - Mobile drawer navigation link sub-component
// =============================================================================
const MobileNavLink = ({ to, icon: Icon, label, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-700 dark:hover:text-green-400 transition-colors"
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </Link>
  );
};

export default Navbar;
