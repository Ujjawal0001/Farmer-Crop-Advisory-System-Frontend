// =============================================================================
// AdminLayout.jsx
// Responsive admin panel layout with collapsible sidebar
// =============================================================================

import { useState, useEffect } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiDatabase,
  FiLayers,
  FiMenu,
  FiX,
  FiLogOut,
  FiUserCheck,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/useToast";

const adminNavItems = [
  { path: "/admin/dashboard", icon: FiGrid, label: "Global Metrics" },
  { path: "/admin/users", icon: FiUsers, label: "Farmer Directory" },
  { path: "/admin/crops", icon: FiDatabase, label: "Crop Database" },
  { path: "/admin/soil", icon: FiLayers, label: "Soil Analytics" },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const location = useLocation();

  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Admin logged out successfully.");
    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ==================== SIDEBAR ==================== */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64
        bg-slate-900 border-r border-slate-800 shadow-xl
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full text-slate-200">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-3"
              onClick={() => {
                if (window.innerWidth < 1024) setSidebarOpen(false);
              }}
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600/35 border border-indigo-500/30 flex items-center justify-center">
                <span className="text-xl">🛠️</span>
              </div>
              <div>
                <h1 className="text-base font-bold text-white tracking-wide">
                  Advisor Portal
                </h1>
                <p className="text-xs text-indigo-400 font-medium">
                  Admin System
                </p>
              </div>
            </Link>

            {/* Mobile Close Button */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition lg:hidden"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Logged Admin Card */}
          <div className="px-4 py-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/65 border border-slate-800">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <FiUserCheck className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-100 truncate">
                  {user?.name || "System Admin"}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {user?.email || "admin@system.local"}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
            <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Management
            </p>

            {adminNavItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    if (window.innerWidth < 1024) setSidebarOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                  ${
                    active
                      ? "bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/15"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 ${active ? "text-white" : "text-slate-400"}`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer - Logout */}
          <div className="p-4 border-t border-slate-800">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition duration-200"
            >
              <FiLogOut className="w-5 h-5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT AREA ==================== */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarOpen ? "sidebar-open-margin" : "ml-0"
        }`}
      >
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition"
                aria-label="Toggle Sidebar"
              >
                <FiMenu className="w-6 h-6" />
              </button>
              <span className="text-sm font-semibold uppercase tracking-wider text-slate-400 hidden sm:inline-block">
                Admin Console
              </span>
            </div>

            <div className="flex items-center gap-3 text-right">
              <div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full border border-indigo-500/20">
                  ADMIN ROLE
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Nested Route Area */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
