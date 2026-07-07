// =============================================================================
// Sidebar.jsx - Dashboard sidebar navigation with collapsible support
// =============================================================================

import { Link, useLocation } from "react-router-dom";
import {
  FiGrid,
  FiLayers,
  FiCloud,
  FiBarChart2,
  FiClock,
  FiUser,
  FiX,
  FiLogOut,
  FiChevronLeft,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

// Navigation items
const navItems = [
  { path: "/dashboard", icon: FiGrid, label: "Dashboard", exact: true },
  { path: "/dashboard/soil", icon: FiLayers, label: "Soil Info" },
  { path: "/dashboard/weather", icon: FiCloud, label: "Weather" },
  {
    path: "/dashboard/recommend",
    icon: FiBarChart2,
    label: "Recommendations",
  },
  { path: "/dashboard/history", icon: FiClock, label: "History" },
  { path: "/dashboard/profile", icon: FiUser, label: "Profile" },
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <>
      {/* Overlay (Mobile only) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64
        bg-gradient-to-b from-green-800 via-green-900 to-green-950
        dark:from-slate-800 dark:via-slate-900 dark:to-slate-950
        shadow-2xl transform transition-transform duration-300 ease-in-out
        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-green-700/50 dark:border-slate-700/50">
            <Link
              to="/dashboard"
              className="flex items-center gap-3"
              onClick={onClose}
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <span className="text-2xl">🌾</span>
              </div>

              <div>
                <h1 className="text-lg font-bold text-white">
                  Farm Advisory
                </h1>
                <p className="text-xs text-green-300 dark:text-slate-400">
                  Crop Management
                </p>
              </div>
            </Link>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition"
            >
              <FiX className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* User Card */}
          <div className="px-4 py-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10">
              <div className="w-10 h-10 rounded-full bg-green-400/20 flex items-center justify-center">
                <FiUser className="w-5 h-5 text-green-300" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold truncate">
                  {user?.name || "Farmer"}
                </p>

                <p className="text-xs text-green-300/70 truncate">
                  {user?.email || "farmer@example.com"}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
            <p className="px-3 py-2 text-xs uppercase tracking-wider text-green-400/70">
              Navigation
            </p>

            {navItems.map((item) => {
              const active = isActive(item);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                  ${
                    active
                      ? "bg-white/20 text-white"
                      : "text-green-100/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 ${
                      active ? "text-green-300" : ""
                    }`}
                  />

                  <span>{item.label}</span>

                  {active && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom */}
          <div className="px-4 py-4 border-t border-green-700/50 space-y-2">
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-green-100/70 hover:bg-white/10 hover:text-white transition"
            >
              {darkMode ? (
                <FiSun className="w-5 h-5" />
              ) : (
                <FiMoon className="w-5 h-5" />
              )}

              <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>

            <Link
              to="/"
              className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-green-100/70 hover:bg-white/10 hover:text-white transition"
            >
              <FiChevronLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>

            <button
              onClick={() => {
                logout();
                onClose();
              }}
              className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-red-300 hover:bg-red-500/20 transition"
            >
              <FiLogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;