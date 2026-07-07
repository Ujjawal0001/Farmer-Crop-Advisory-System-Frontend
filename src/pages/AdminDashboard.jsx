import React from "react";
import { FiGrid, FiUsers, FiDatabase, FiLayers } from "react-icons/fi";

const AdminDashboard = () => {
  const stats = [
    { label: "Active Farmers", value: "342", change: "+12.4%", icon: FiUsers, color: "bg-emerald-500" },
    { label: "Total Soil Analyses", value: "1,208", change: "+8.2%", icon: FiLayers, color: "bg-indigo-500" },
    { label: "Supported Crop Varieties", value: "17", change: "Stable", icon: FiDatabase, color: "bg-amber-500" },
    { label: "System API Health", value: "99.8%", change: "Healthy", icon: FiGrid, color: "bg-sky-500" },
  ];

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Title block */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
          System Overview & Metrics
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Monitor registration velocity, soil data submissions, and advisor status.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center justify-between"
          >
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {stat.label}
              </span>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </p>
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  stat.change.startsWith("+")
                    ? "bg-green-500/10 text-green-600 dark:text-green-400"
                    : "bg-slate-500/10 text-slate-500 dark:text-slate-400"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div className={`p-4 rounded-xl text-white ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Activity Table Placeholder */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Recent Registrations
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400">
                <th className="py-3 font-semibold">Farmer Name</th>
                <th className="py-3 font-semibold">Email</th>
                <th className="py-3 font-semibold">Region</th>
                <th className="py-3 font-semibold">Farm Size</th>
                <th className="py-3 font-semibold text-right">Registered</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {[
                { name: "Rajesh Patel", email: "rajesh@farms.com", region: "Gujarat", size: "12 Acres", date: "June 28, 2026" },
                { name: "Srinivas Rao", email: "srinivas@fields.org", region: "Andhra Pradesh", size: "8 Acres", date: "June 27, 2026" },
                { name: "Gurpreet Singh", email: "gurpreet@agro.net", region: "Punjab", size: "24 Acres", date: "June 25, 2026" },
              ].map((row, idx) => (
                <tr key={idx} className="text-slate-700 dark:text-slate-300">
                  <td className="py-3 font-medium">{row.name}</td>
                  <td className="py-3 text-slate-400">{row.email}</td>
                  <td className="py-3">{row.region}</td>
                  <td className="py-3">{row.size}</td>
                  <td className="py-3 text-right text-slate-400">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
