import React from "react";
import { FiDatabase, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";

const AdminCrops = () => {
  const cropRules = [
    { name: "Rice", season: "Kharif", soilType: "Alluvial, Clay", pH: "5.5 - 7.0", moisture: "60% - 90%" },
    { name: "Wheat", season: "Rabi", soilType: "Alluvial, Loamy", pH: "6.0 - 7.5", moisture: "40% - 65%" },
    { name: "Maize", season: "Kharif, Rabi", soilType: "Loamy, Alluvial", pH: "5.5 - 7.5", moisture: "50% - 75%" },
    { name: "Sugarcane", season: "Kharif", soilType: "Alluvial, Loamy", pH: "6.0 - 8.0", moisture: "60% - 85%" },
    { name: "Cotton", season: "Kharif", soilType: "Black, Alluvial", pH: "6.0 - 8.0", moisture: "40% - 65%" },
  ];

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <FiDatabase className="text-indigo-500" />
            Crop Rule Database
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Configure matching rules, pH/NPK thresholds, and water requirements.
          </p>
        </div>

        <button className="flex items-center gap-2 btn-primary px-4 py-2 text-sm font-semibold self-start">
          <FiPlus />
          Add Crop Rule
        </button>
      </div>

      {/* Rules Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-400 font-semibold">
                <th className="px-6 py-4">Crop Name</th>
                <th className="px-6 py-4">Growing Season</th>
                <th className="px-6 py-4">Ideal Soils</th>
                <th className="px-6 py-4">Optimal pH</th>
                <th className="px-6 py-4">Moisture Needs</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {cropRules.map((crop, idx) => (
                <tr key={idx} className="text-slate-700 dark:text-slate-300 hover:bg-slate-50/55 dark:hover:bg-slate-700/25 transition">
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>🌾</span> {crop.name}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      {crop.season}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{crop.soilType}</td>
                  <td className="px-6 py-4">{crop.pH}</td>
                  <td className="px-6 py-4">{crop.moisture}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCrops;
