import React from "react";
import { FiLayers, FiDownload, FiCheckCircle } from "react-icons/fi";

const AdminSoil = () => {
  const issues = [
    { area: "Gujarat Central", pH: "5.1", npk: "Low Nitrogen (62 mg/kg)", status: "Alert Issued", date: "June 28" },
    { area: "Punjab North", pH: "7.9", npk: "High Potassium (280 mg/kg)", status: "Balanced", date: "June 26" },
    { area: "Andhra Coastal", pH: "6.4", npk: "Low Phosphorus (28 mg/kg)", status: "Alert Issued", date: "June 25" },
  ];

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <FiLayers className="text-indigo-500" />
            Soil Quality Analytics
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Analyze regional nutrient deficits, pH anomalies, and fertilization trends.
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-sm font-semibold rounded-xl transition self-start shadow-sm">
          <FiDownload />
          Export Report
        </button>
      </div>

      {/* Analytics Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-950 dark:text-white">Soil Type Distribution</h3>
          <div className="space-y-2">
            {[
              { type: "Loamy", pct: "45%" },
              { type: "Alluvial", pct: "30%" },
              { type: "Black", pct: "15%" },
              { type: "Others", pct: "10%" },
            ].map((t, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-slate-500">{t.type}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{t.pct}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-950 dark:text-white">Average Nutrient Deficit</h3>
          <div className="space-y-2">
            {[
              { type: "Nitrogen Deficit", value: "32% of samples" },
              { type: "Phosphorus Deficit", value: "24% of samples" },
              { type: "Potassium Deficit", value: "18% of samples" },
              { type: "Acidic pH (< 5.5)", value: "12% of samples" },
            ].map((t, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-slate-500">{t.type}</span>
                <span className="font-semibold text-rose-600 dark:text-rose-400">{t.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-950 dark:text-white">System Advisory Success</h3>
          <div className="flex items-center gap-4 py-2">
            <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-500">
              <FiCheckCircle className="w-8 h-8" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">92.4%</p>
              <p className="text-xs text-slate-400 mt-0.5">High advisory matching accuracy index</p>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Soil alerts table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Recent Soil Logs & Advisories
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400">
                <th className="py-3 font-semibold">Region Zone</th>
                <th className="py-3 font-semibold">pH Level</th>
                <th className="py-3 font-semibold">NPK Diagnostics</th>
                <th className="py-3 font-semibold">Status</th>
                <th className="py-3 font-semibold text-right">Logged Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {issues.map((row, idx) => (
                <tr key={idx} className="text-slate-700 dark:text-slate-300">
                  <td className="py-3 font-semibold">{row.area}</td>
                  <td className="py-3 font-medium">{row.pH}</td>
                  <td className="py-3 text-slate-400">{row.npk}</td>
                  <td className="py-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        row.status === "Balanced"
                          ? "bg-green-500/10 text-green-600 dark:text-green-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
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

export default AdminSoil;
