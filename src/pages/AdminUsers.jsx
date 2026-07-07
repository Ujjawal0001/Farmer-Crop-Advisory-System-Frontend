import React, { useState, useEffect } from "react";
import { 
  FiUsers, 
  FiSearch, 
  FiMail, 
  FiMapPin, 
  FiCalendar, 
  FiLayers, 
  FiFileText, 
  FiToggleLeft, 
  FiToggleRight, 
  FiX, 
  FiCloud, 
  FiDroplet, 
  FiTrendingUp, 
  FiActivity 
} from "react-icons/fi";
import { WiThermometer } from "react-icons/wi";
import { getAdminUsers, toggleUserStatus, getUserReports } from "../services/adminService";
import Loader from "../components/Loader";
import { useToast } from "../hooks/useToast";
import { formatDate } from "../utils/helpers";

const AdminUsers = () => {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Modal State
  const [selectedUser, setSelectedUser] = useState(null);
  const [reports, setReports] = useState(null);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("soil"); // "soil" or "advisories"

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getAdminUsers();
      if (response.success) {
        setUsers(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load farmers directory.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId, userName) => {
    try {
      const response = await toggleUserStatus(userId);
      if (response.success) {
        toast.success(response.message);
        // Refresh local state without full reload loader
        setUsers(prev => 
          prev.map(u => u._id === userId ? { ...u, isActive: response.data.isActive } : u)
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to update status for ${userName}`);
    }
  };

  const handleOpenReports = async (user) => {
    setSelectedUser(user);
    setReports(null);
    setReportsLoading(true);
    setActiveTab("soil");

    try {
      const response = await getUserReports(user._id);
      if (response.success) {
        setReports(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to fetch reports for ${user.name}`);
      setSelectedUser(null);
    } finally {
      setReportsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
    setReports(null);
  };

  // Filter users based on search term
  const filteredUsers = users.filter(u => {
    const term = searchTerm.toLowerCase();
    const nameMatch = u.name?.toLowerCase().includes(term);
    const emailMatch = u.email?.toLowerCase().includes(term);
    const locMatch = u.location?.toLowerCase().includes(term);
    return nameMatch || emailMatch || locMatch;
  });

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <div className="space-y-8 animate-fadeInUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <FiUsers className="text-indigo-500" />
            Farmer Directory
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Browse and manage farmers registered in the system.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, email, city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-80 pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      {/* Directory Grid */}
      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredUsers.map((u) => (
            <div
              key={u._id}
              className={`p-6 bg-white dark:bg-slate-800 rounded-2xl border shadow-sm flex flex-col justify-between transition-all duration-300 ${
                u.isActive 
                  ? "border-slate-100 dark:border-slate-700/60" 
                  : "border-rose-100 dark:border-rose-950/40 bg-slate-50/50 dark:bg-slate-900/30 opacity-75"
              }`}
            >
              <div className="space-y-4">
                {/* Profile Head */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-lg flex items-center justify-center border border-indigo-500/20">
                      {u.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        {u.name}
                        {!u.isActive && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-rose-500/10 text-rose-500 rounded-full border border-rose-500/20">
                            Deactivated
                          </span>
                        )}
                      </h3>
                      <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full">
                        {u.farmSize || "N/A"} Land
                      </span>
                    </div>
                  </div>
                </div>

                {/* Attributes */}
                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <FiMail className="text-slate-400 flex-shrink-0" />
                    <span className="truncate">{u.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMapPin className="text-slate-400 flex-shrink-0" />
                    <span>{u.location || "Not Specified"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCalendar className="text-slate-400 flex-shrink-0" />
                    <span>Joined {formatDate(u.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/50 flex justify-end gap-2">
                <button 
                  onClick={() => handleOpenReports(u)}
                  className="px-3 py-1.5 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  <FiFileText />
                  View Reports
                </button>
                <button 
                  onClick={() => handleToggleStatus(u._id, u.name)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                    u.isActive 
                      ? "text-rose-600 dark:text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-200/50 dark:border-rose-900/30" 
                      : "text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-200/50 dark:border-emerald-900/30"
                  }`}
                >
                  {u.isActive ? (
                    <>
                      <FiToggleLeft />
                      Disable User
                    </>
                  ) : (
                    <>
                      <FiToggleRight />
                      Enable User
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center card bg-white dark:bg-slate-800 border-dashed border-2">
          <p className="text-slate-400">No farmers found matching your criteria.</p>
        </div>
      )}
      </div>

      {/* ==================== REPORTS MODAL ==================== */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-700">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-700">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FiFileText className="text-indigo-500" />
                  Farmer Profile Reports
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Name: <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedUser.name}</span> | Email: <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedUser.email}</span>
                </p>
              </div>
              <button 
                onClick={handleCloseModal}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-100 dark:border-slate-700 px-6 bg-slate-50/50 dark:bg-slate-900/10">
              <button
                onClick={() => setActiveTab("soil")}
                className={`py-3.5 px-4 font-semibold text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === "soil"
                    ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                }`}
              >
                <FiLayers className="w-4 h-4" />
                Soil Submissions
              </button>
              <button
                onClick={() => setActiveTab("advisories")}
                className={`py-3.5 px-4 font-semibold text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === "advisories"
                    ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                }`}
              >
                <FiActivity className="w-4 h-4" />
                Advisory Reports
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 min-h-[300px]">
              {reportsLoading ? (
                <div className="h-full flex items-center justify-center py-20">
                  <Loader fullScreen={false} />
                </div>
              ) : reports ? (
                <>
                  {/* Soil Submissions Tab */}
                  {activeTab === "soil" && (
                    <div className="space-y-4">
                      {reports.soils && reports.soils.length > 0 ? (
                        <div className="overflow-x-auto rounded-2xl border border-slate-150 dark:border-slate-700 shadow-sm">
                          <table className="w-full text-left border-collapse text-sm">
                            <thead>
                              <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-400 border-b border-slate-100 dark:border-slate-700 font-semibold">
                                <th className="px-4 py-3">Soil Type</th>
                                <th className="px-4 py-3">pH</th>
                                <th className="px-4 py-3">NPK levels</th>
                                <th className="px-4 py-3">Moisture</th>
                                <th className="px-4 py-3">Season</th>
                                <th className="px-4 py-3">Land Area</th>
                                <th className="px-4 py-3 text-right">Logged Date</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                              {reports.soils.map((soil) => (
                                <tr key={soil._id} className="text-slate-700 dark:text-slate-300 hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{soil.soilType}</td>
                                  <td className="px-4 py-3 font-medium">{soil.ph}</td>
                                  <td className="px-4 py-3 text-xs">
                                    <div className="flex gap-2">
                                      <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded">N: {soil.nitrogen}</span>
                                      <span className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded">P: {soil.phosphorus}</span>
                                      <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded">K: {soil.potassium}</span>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 font-medium text-sky-500">{soil.moisture}%</td>
                                  <td className="px-4 py-3">{soil.season}</td>
                                  <td className="px-4 py-3">{soil.landArea} Acres</td>
                                  <td className="px-4 py-3 text-right text-slate-400 text-xs">{formatDate(soil.createdAt)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-16 text-slate-400">
                          <p className="text-lg">🌾 No soil submissions logged yet.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Advisory Reports Tab */}
                  {activeTab === "advisories" && (
                    <div className="space-y-6">
                      {reports.recommendations && reports.recommendations.length > 0 ? (
                        reports.recommendations.map((rec) => (
                          <div 
                            key={rec._id} 
                            className="p-5 border border-slate-150 dark:border-slate-700 rounded-2xl shadow-sm space-y-4 bg-slate-50/30 dark:bg-slate-900/10"
                          >
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-700/50 pb-3">
                              <div>
                                <h4 className="font-bold text-slate-900 dark:text-white text-base">
                                  Advisory Report for {rec.city}
                                </h4>
                                <p className="text-xs text-slate-400">
                                  Based on soil: <span className="font-medium text-slate-700 dark:text-slate-300">{rec.soilId?.soilType || "Unknown"}</span> ({rec.soilId?.season || "N/A"})
                                </p>
                              </div>
                              <span className="text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 rounded-full border border-indigo-500/20 w-max">
                                Generated on {formatDate(rec.createdAt)}
                              </span>
                            </div>

                            {/* Weather */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700/50">
                              <div className="flex items-center gap-2">
                                <WiThermometer className="w-6 h-6 text-orange-500" />
                                <div>
                                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">Temp</p>
                                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{rec.weatherData?.temp}°C</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <FiDroplet className="w-4 h-4 text-blue-500" />
                                <div>
                                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">Humidity</p>
                                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{rec.weatherData?.humidity}%</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <FiCloud className="w-4 h-4 text-sky-500" />
                                <div>
                                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">Rainfall</p>
                                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{rec.weatherData?.rainfall || 0} mm</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <FiTrendingUp className="w-4 h-4 text-emerald-500" />
                                <div>
                                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">Yield Forecast</p>
                                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">High Score Match</p>
                                </div>
                              </div>
                            </div>

                            {/* Crops list */}
                            <div className="space-y-2">
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Recommended Crops</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {rec.crops?.map((c, i) => (
                                  <div key={i} className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700/50 flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">{c.cropImage || "🌾"}</span>
                                      <div>
                                        <p className="font-bold text-slate-900 dark:text-white">{c.cropName}</p>
                                        <p className="text-[10px] text-slate-400 truncate max-w-[200px]" title={c.fertilizer}>{c.fertilizer || "No specific fertilizer needed"}</p>
                                      </div>
                                    </div>
                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                      {c.score}% Match
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-16 text-slate-400">
                          <p className="text-lg">🌾 No recommendations requested yet.</p>
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-20 text-slate-400">
                  <p>Failed to load profile reports.</p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-700 flex justify-end">
              <button 
                onClick={handleCloseModal}
                className="px-5 py-2.5 text-sm font-semibold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-xl transition cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
