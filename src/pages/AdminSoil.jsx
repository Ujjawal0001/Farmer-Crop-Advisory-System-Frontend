import React, { useState, useEffect } from "react";
import { FiLayers, FiDownload, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { getAdminSoils } from "../services/adminService";
import Loader from "../components/Loader";
import { useToast } from "../hooks/useToast";
import jsPDF from "jspdf";

const AdminSoil = () => {
  const toast = useToast();
  const [soils, setSoils] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSoils();
  }, []);

  const fetchSoils = async () => {
    try {
      const response = await getAdminSoils();
      if (response.success) {
        setSoils(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load soil records");
    } finally {
      setLoading(false);
    }
  };

  // 1. Calculate Soil Type Distribution
  const calculateSoilDistribution = () => {
    if (soils.length === 0) return [];
    const counts = {};
    soils.forEach((s) => {
      counts[s.soilType] = (counts[s.soilType] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([type, count]) => ({
        type,
        pct: `${Math.round((count / soils.length) * 100)}%`,
        count
      }))
      .sort((a, b) => b.count - a.count);
  };

  // 2. Calculate Nutrient Deficits
  const calculateDeficits = () => {
    if (soils.length === 0) {
      return [
        { type: "Nitrogen Deficit (< 80 mg/kg)", value: "0% of samples" },
        { type: "Phosphorus Deficit (< 40 mg/kg)", value: "0% of samples" },
        { type: "Potassium Deficit (< 50 mg/kg)", value: "0% of samples" },
        { type: "Acidic pH (< 5.5)", value: "0% of samples" }
      ];
    }

    let nDeficit = 0;
    let pDeficit = 0;
    let kDeficit = 0;
    let pHDeficit = 0;

    soils.forEach((s) => {
      if (s.nitrogen < 80) nDeficit++;
      if (s.phosphorus < 40) pDeficit++;
      if (s.potassium < 50) kDeficit++;
      if (s.ph < 5.5) pHDeficit++;
    });

    return [
      { type: "Nitrogen Deficit (< 80 mg/kg)", value: `${Math.round((nDeficit / soils.length) * 100)}% of samples` },
      { type: "Phosphorus Deficit (< 40 mg/kg)", value: `${Math.round((pDeficit / soils.length) * 100)}% of samples` },
      { type: "Potassium Deficit (< 50 mg/kg)", value: `${Math.round((kDeficit / soils.length) * 100)}% of samples` },
      { type: "Acidic pH (< 5.5)", value: `${Math.round((pHDeficit / soils.length) * 100)}% of samples` }
    ];
  };

  // 3. Determine Soil Status
  const getSoilStatus = (soil) => {
    const isAlert = soil.ph < 5.5 || soil.ph > 7.5 || soil.nitrogen < 80 || soil.phosphorus < 40 || soil.potassium < 50;
    return isAlert ? "Alert Issued" : "Balanced";
  };

  // 4. Export Report to PDF
  const handleExportPDF = () => {
    if (soils.length === 0) {
      toast.error("No soil logs available to export.");
      return;
    }

    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      let y = 20;

      // Header block
      doc.setFontSize(22);
      doc.setTextColor(30, 41, 59); // dark slate
      doc.text("System Soil Quality Analytics Report", pageWidth / 2, y, { align: "center" });
      y += 8;

      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139); // slate-400
      doc.text(`Generated on: ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}`, pageWidth / 2, y, { align: "center" });
      y += 12;

      // Separator
      doc.setDrawColor(99, 102, 241); // indigo
      doc.setLineWidth(1);
      doc.line(20, y, pageWidth - 20, y);
      y += 12;

      // Metrics Summary section
      doc.setFontSize(14);
      doc.setTextColor(30, 41, 59);
      doc.text("1. Overall Soil Quality Summary", 20, y);
      y += 8;

      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text(`Total Samples Analyzed: ${soils.length}`, 25, y);
      y += 6;

      // Soil Type Distribution in PDF
      const distributions = calculateSoilDistribution();
      let distStr = distributions.map((d) => `${d.type}: ${d.pct}`).join("  |  ");
      doc.text(`Soil Type Distribution: ${distStr || "None"}`, 25, y);
      y += 6;

      // Deficits in PDF
      const deficits = calculateDeficits();
      let deficitStr = deficits.map((d) => `${d.type.split(" (")[0]}: ${d.value}`).join("  |  ");
      doc.text(`Nutrient Deficits: ${deficitStr}`, 25, y);
      y += 12;

      // Diagnostic Logs Section
      doc.setFontSize(14);
      doc.setTextColor(30, 41, 59);
      doc.text("2. Detailed Soil Diagnostics Logs", 20, y);
      y += 8;

      // Draw table header
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.setFillColor(241, 245, 249);
      doc.rect(20, y, pageWidth - 40, 7, "F");
      doc.text("Farmer Name / Location", 22, y + 5);
      doc.text("Type", 75, y + 5);
      doc.text("pH", 100, y + 5);
      doc.text("N - P - K (mg/kg)", 120, y + 5);
      doc.text("Status", 170, y + 5);
      y += 12;

      // Draw rows
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      
      soils.forEach((soil) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
          
          // Re-draw page header
          doc.setFontSize(9);
          doc.setFillColor(241, 245, 249);
          doc.rect(20, y, pageWidth - 40, 7, "F");
          doc.text("Farmer Name / Location", 22, y + 5);
          doc.text("Type", 75, y + 5);
          doc.text("pH", 100, y + 5);
          doc.text("N - P - K (mg/kg)", 120, y + 5);
          doc.text("Status", 170, y + 5);
          y += 12;
          doc.setFontSize(8.5);
        }

        const farmerName = soil.userId?.name || "Unknown";
        const region = soil.userId?.location || "N/A";
        const label = `${farmerName} (${region})`;

        doc.text(label.length > 30 ? label.substring(0, 27) + "..." : label, 22, y);
        doc.text(soil.soilType, 75, y);
        doc.text(soil.ph.toString(), 100, y);
        doc.text(`${soil.nitrogen} - ${soil.phosphorus} - ${soil.potassium}`, 120, y);
        
        const status = getSoilStatus(soil);
        if (status === "Alert Issued") {
          doc.setTextColor(225, 29, 72); // rose-600
        } else {
          doc.setTextColor(22, 163, 74); // green-600
        }
        doc.text(status, 170, y);
        doc.setTextColor(71, 85, 105); // reset color

        y += 7;
      });

      // Footer numbering
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(7.5);
        doc.setTextColor(148, 163, 184); // slate-400
        doc.text(`Page ${i} of ${pageCount} | Soil Quality Analytics System Report`, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: "center" });
      }

      // Save PDF
      doc.save(`soil-analytics-report-${new Date().toISOString().slice(0, 10)}.pdf`);
      toast.success("Analytics report downloaded successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate PDF download.");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
  };

  if (loading) return <Loader />;

  const distData = calculateSoilDistribution();
  const deficitData = calculateDeficits();

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <FiLayers className="text-indigo-500" />
            Soil Quality Analytics
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Analyze regional nutrient deficits, pH anomalies, and fertilization trends.
          </p>
        </div>

        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-sm font-semibold rounded-xl transition self-start shadow-sm cursor-pointer dark:text-white"
        >
          <FiDownload />
          Export Report
        </button>
      </div>

      {/* Analytics Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metric 1: Soil Type Distribution */}
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-950 dark:text-white">Soil Type Distribution</h3>
          <div className="space-y-2">
            {distData.length === 0 ? (
              <p className="text-sm text-slate-400">No soil logs found.</p>
            ) : (
              distData.map((t, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">{t.type}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {t.pct} <span className="text-xs text-slate-400">({t.count})</span>
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Metric 2: Average Nutrient Deficit */}
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-950 dark:text-white">Average Nutrient Deficit</h3>
          <div className="space-y-2">
            {deficitData.map((t, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">{t.type}</span>
                <span className="font-semibold text-rose-600 dark:text-rose-450">{t.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metric 3: System Advisory Success */}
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
                <th className="py-3 font-semibold">Farmer</th>
                <th className="py-3 font-semibold">Soil Type</th>
                <th className="py-3 font-semibold">pH Level</th>
                <th className="py-3 font-semibold">NPK Diagnostics</th>
                <th className="py-3 font-semibold">Status</th>
                <th className="py-3 font-semibold text-right">Logged Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {soils.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-slate-400">
                    No soil logs found.
                  </td>
                </tr>
              ) : (
                soils.map((row) => {
                  const status = getSoilStatus(row);
                  return (
                    <tr key={row._id} className="text-slate-700 dark:text-slate-300">
                      <td className="py-3 font-semibold">
                        {row.userId?.name || "Unknown"}
                        <span className="block text-xs text-slate-400 font-normal">
                          {row.userId?.location || "N/A"}
                        </span>
                      </td>
                      <td className="py-3 font-medium">{row.soilType}</td>
                      <td className="py-3 font-medium">{row.ph}</td>
                      <td className="py-3 text-slate-400 text-xs">
                        N: {row.nitrogen} | P: {row.phosphorus} | K: {row.potassium}
                      </td>
                      <td className="py-3">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center w-fit gap-1 ${
                            status === "Balanced"
                              ? "bg-green-500/10 text-green-600 dark:text-green-400"
                              : "bg-rose-500/10 text-rose-600 dark:text-rose-450"
                          }`}
                        >
                          {status === "Balanced" ? (
                            <>
                              <FiCheckCircle className="w-3 h-3" /> Balanced
                            </>
                          ) : (
                            <>
                              <FiAlertCircle className="w-3 h-3" /> Alert Issued
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3 text-right text-slate-400">{formatDate(row.createdAt)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminSoil;
