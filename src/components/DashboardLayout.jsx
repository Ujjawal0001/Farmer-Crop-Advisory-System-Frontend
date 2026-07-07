// =============================================================================
// DashboardLayout.jsx
// Responsive dashboard layout with collapsible sidebar
// =============================================================================

import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = () => {
  const { user } = useAuth();

  // Sidebar open by default on desktop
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Section */}
      <div
        className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? "sidebar-open-margin" : "ml-0"
        }`}
      >
        {/* ==================== TOP NAVBAR ==================== */}
        <header className="sticky top-0 z-30 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            >
              <FiMenu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>

            {/* Title */}
            <h1 className="text-lg md:text-xl font-bold text-green-700 dark:text-green-400">
              🌾 Farm Advisory
            </h1>

            {/* User */}
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {user?.name || "Farmer"}
              </p>
            </div>
          </div>
        </header>

        {/* ==================== PAGE CONTENT ==================== */}
        <main className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;