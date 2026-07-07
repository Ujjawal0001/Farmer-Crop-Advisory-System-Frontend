import React, { useState, useEffect } from "react";
import { FiDatabase, FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiSliders, FiInfo } from "react-icons/fi";
import { getAdminCrops, createCropRule, updateCropRule, deleteCropRule } from "../services/adminService";
import Loader from "../components/Loader";
import { useToast } from "../hooks/useToast";

const SOIL_TYPES = ["Alluvial", "Black", "Red", "Laterite", "Sandy", "Clay", "Loamy", "Silt"];
const SEASONS = ["Kharif", "Rabi", "Zaid", "Whole Year"];

const initialFormState = {
  name: "",
  emoji: "🌾",
  idealSoilTypes: [],
  idealPhRange: { min: "", max: "" },
  idealNitrogen: { min: "", max: "" },
  idealPhosphorus: { min: "", max: "" },
  idealPotassium: { min: "", max: "" },
  idealMoisture: { min: "", max: "" },
  idealTempRange: { min: "", max: "" },
  seasons: [],
  waterRequirement: "",
  growingDuration: "",
  baseYield: "",
  fertilizers: ""
};

const AdminCrops = () => {
  const toast = useToast();
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Modals & Edit States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCropId, setEditCropId] = useState(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [deleteCropId, setDeleteCropId] = useState(null);

  // Form State
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      const response = await getAdminCrops();
      if (response.success) {
        setCrops(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load crop rules");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNestedInputChange = (category, subfield, value) => {
    setFormData((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subfield]: value
      }
    }));
  };

  const handleCheckboxChange = (category, value) => {
    setFormData((prev) => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return {
        ...prev,
        [category]: updated
      };
    });
  };

  const openAddModal = () => {
    setEditCropId(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const openEditModal = (crop) => {
    setEditCropId(crop._id);
    setFormData({
      name: crop.name,
      emoji: crop.emoji || "🌾",
      idealSoilTypes: crop.idealSoilTypes || [],
      idealPhRange: {
        min: crop.idealPhRange?.min !== undefined ? crop.idealPhRange.min : "",
        max: crop.idealPhRange?.max !== undefined ? crop.idealPhRange.max : ""
      },
      idealNitrogen: {
        min: crop.idealNitrogen?.min !== undefined ? crop.idealNitrogen.min : "",
        max: crop.idealNitrogen?.max !== undefined ? crop.idealNitrogen.max : ""
      },
      idealPhosphorus: {
        min: crop.idealPhosphorus?.min !== undefined ? crop.idealPhosphorus.min : "",
        max: crop.idealPhosphorus?.max !== undefined ? crop.idealPhosphorus.max : ""
      },
      idealPotassium: {
        min: crop.idealPotassium?.min !== undefined ? crop.idealPotassium.min : "",
        max: crop.idealPotassium?.max !== undefined ? crop.idealPotassium.max : ""
      },
      idealMoisture: {
        min: crop.idealMoisture?.min !== undefined ? crop.idealMoisture.min : "",
        max: crop.idealMoisture?.max !== undefined ? crop.idealMoisture.max : ""
      },
      idealTempRange: {
        min: crop.idealTempRange?.min !== undefined ? crop.idealTempRange.min : "",
        max: crop.idealTempRange?.max !== undefined ? crop.idealTempRange.max : ""
      },
      seasons: crop.seasons || [],
      waterRequirement: crop.waterRequirement || "",
      growingDuration: crop.growingDuration || "",
      baseYield: crop.baseYield || "",
      fertilizers: crop.fertilizers ? crop.fertilizers.join(", ") : ""
    });
    setIsModalOpen(true);
  };

  const openDeleteConfirm = (cropId) => {
    setDeleteCropId(cropId);
    setIsDeleteConfirmOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Validations
    if (!formData.name.trim()) {
      toast.error("Crop name is required");
      setSubmitting(false);
      return;
    }
    if (formData.idealSoilTypes.length === 0) {
      toast.error("Please select at least one ideal soil type");
      setSubmitting(false);
      return;
    }
    if (formData.seasons.length === 0) {
      toast.error("Please select at least one growing season");
      setSubmitting(false);
      return;
    }

    const payload = {
      ...formData,
      idealPhRange: {
        min: Number(formData.idealPhRange.min),
        max: Number(formData.idealPhRange.max)
      },
      idealNitrogen: {
        min: Number(formData.idealNitrogen.min),
        max: Number(formData.idealNitrogen.max)
      },
      idealPhosphorus: {
        min: Number(formData.idealPhosphorus.min),
        max: Number(formData.idealPhosphorus.max)
      },
      idealPotassium: {
        min: Number(formData.idealPotassium.min),
        max: Number(formData.idealPotassium.max)
      },
      idealMoisture: {
        min: Number(formData.idealMoisture.min),
        max: Number(formData.idealMoisture.max)
      },
      idealTempRange: {
        min: Number(formData.idealTempRange.min),
        max: Number(formData.idealTempRange.max)
      },
      fertilizers: formData.fertilizers
        ? formData.fertilizers.split(",").map((f) => f.trim()).filter(Boolean)
        : []
    };

    try {
      if (editCropId) {
        const response = await updateCropRule(editCropId, payload);
        if (response.success) {
          toast.success("Crop rule updated successfully!");
          setIsModalOpen(false);
          fetchCrops();
        }
      } else {
        const response = await createCropRule(payload);
        if (response.success) {
          toast.success("New crop rule added successfully!");
          setIsModalOpen(false);
          fetchCrops();
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save crop rule");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await deleteCropRule(deleteCropId);
      if (response.success) {
        toast.success("Crop rule deleted successfully");
        setIsDeleteConfirmOpen(false);
        fetchCrops();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete crop rule");
    }
  };

  if (loading) return <Loader />;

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

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 btn-primary px-4 py-2.5 text-sm font-semibold self-start rounded-xl cursor-pointer hover:opacity-90 transition"
        >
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
                <th className="px-6 py-4">NPK Target (mg/kg)</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {crops.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-slate-400">
                    No crop rules found in database. Create one above!
                  </td>
                </tr>
              ) : (
                crops.map((crop) => (
                  <tr key={crop._id} className="text-slate-700 dark:text-slate-300 hover:bg-slate-50/55 dark:hover:bg-slate-700/25 transition">
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="text-lg">{crop.emoji || "🌾"}</span> {crop.name}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {crop.seasons.map((s, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400 max-w-xs truncate">
                      {crop.idealSoilTypes.join(", ")}
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {crop.idealPhRange.min} - {crop.idealPhRange.max}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {crop.idealMoisture.min}% - {crop.idealMoisture.max}%
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-xs space-y-0.5">
                      <div><span className="font-semibold text-slate-600 dark:text-slate-300">N:</span> {crop.idealNitrogen.min}-{crop.idealNitrogen.max}</div>
                      <div><span className="font-semibold text-slate-600 dark:text-slate-300">P:</span> {crop.idealPhosphorus.min}-{crop.idealPhosphorus.max}</div>
                      <div><span className="font-semibold text-slate-600 dark:text-slate-300">K:</span> {crop.idealPotassium.min}-{crop.idealPotassium.max}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => openEditModal(crop)}
                          className="p-1.5 text-slate-400 hover:text-indigo-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
                          title="Edit Crop Rule"
                        >
                          <FiEdit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteConfirm(crop._id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
                          title="Delete Crop Rule"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Crop Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 dark:border-slate-700 p-6 sm:p-8 animate-fadeInUp relative">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FiSliders className="text-indigo-500" />
                {editCropId ? "Modify Crop Rule" : "Create New Crop Rule"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg transition cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Group 1: General Info */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <FiInfo className="w-4 h-4" /> General Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Crop Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rice, Mustard"
                      className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Emoji Icon</label>
                    <input
                      type="text"
                      name="emoji"
                      value={formData.emoji}
                      onChange={handleInputChange}
                      placeholder="🌾"
                      className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 text-center dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Water Requirement</label>
                    <input
                      type="text"
                      name="waterRequirement"
                      value={formData.waterRequirement}
                      onChange={handleInputChange}
                      placeholder="e.g. Low (250-400 mm)"
                      className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Growing Duration</label>
                    <input
                      type="text"
                      name="growingDuration"
                      value={formData.growingDuration}
                      onChange={handleInputChange}
                      placeholder="e.g. 90-120 days"
                      className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Base Expected Yield</label>
                    <input
                      type="text"
                      name="baseYield"
                      value={formData.baseYield}
                      onChange={handleInputChange}
                      placeholder="e.g. 4-6 tonnes/hectare"
                      className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Key Fertilizers (Comma-separated)</label>
                    <input
                      type="text"
                      name="fertilizers"
                      value={formData.fertilizers}
                      onChange={handleInputChange}
                      placeholder="Urea, DAP, MOP"
                      className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Group 2: Soils and Seasons Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-750 pt-6">
                {/* Soil Types Selector */}
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Ideal Soil Types</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SOIL_TYPES.map((soil) => (
                      <label
                        key={soil}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-medium cursor-pointer transition select-none ${
                          formData.idealSoilTypes.includes(soil)
                            ? "bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400"
                            : "border-slate-200 dark:border-slate-750 hover:bg-slate-55/30 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.idealSoilTypes.includes(soil)}
                          onChange={() => handleCheckboxChange("idealSoilTypes", soil)}
                          className="hidden"
                        />
                        {formData.idealSoilTypes.includes(soil) ? <FiCheck className="w-3.5 h-3.5 shrink-0" /> : <div className="w-3.5 h-3.5 shrink-0 border border-slate-300 dark:border-slate-650 rounded-sm" />}
                        {soil}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Seasons Selector */}
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Growing Seasons</label>
                  <div className="grid grid-cols-2 gap-2">
                    {SEASONS.map((season) => (
                      <label
                        key={season}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-medium cursor-pointer transition select-none ${
                          formData.seasons.includes(season)
                            ? "bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400"
                            : "border-slate-200 dark:border-slate-750 hover:bg-slate-55/30 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.seasons.includes(season)}
                          onChange={() => handleCheckboxChange("seasons", season)}
                          className="hidden"
                        />
                        {formData.seasons.includes(season) ? <FiCheck className="w-3.5 h-3.5 shrink-0" /> : <div className="w-3.5 h-3.5 shrink-0 border border-slate-300 dark:border-slate-650 rounded-sm" />}
                        {season}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Group 3: Ranges inputs */}
              <div className="border-t border-slate-100 dark:border-slate-750 pt-6 space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Environmental & Soil Metrics (Ideal Min / Max Ranges)</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {/* pH */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Optimal Soil pH Range</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.1"
                        placeholder="Min (e.g. 5.5)"
                        value={formData.idealPhRange.min}
                        onChange={(e) => handleNestedInputChange("idealPhRange", "min", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                      <span className="text-slate-400">-</span>
                      <input
                        type="number"
                        step="0.1"
                        placeholder="Max (e.g. 7.5)"
                        value={formData.idealPhRange.max}
                        onChange={(e) => handleNestedInputChange("idealPhRange", "max", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  {/* Moisture */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Ideal Moisture Range (%)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min % (e.g. 40)"
                        value={formData.idealMoisture.min}
                        onChange={(e) => handleNestedInputChange("idealMoisture", "min", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                      <span className="text-slate-400">-</span>
                      <input
                        type="number"
                        placeholder="Max % (e.g. 70)"
                        value={formData.idealMoisture.max}
                        onChange={(e) => handleNestedInputChange("idealMoisture", "max", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  {/* Temp */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Optimal Temperature Range (°C)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min °C (e.g. 15)"
                        value={formData.idealTempRange.min}
                        onChange={(e) => handleNestedInputChange("idealTempRange", "min", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                      <span className="text-slate-400">-</span>
                      <input
                        type="number"
                        placeholder="Max °C (e.g. 30)"
                        value={formData.idealTempRange.max}
                        onChange={(e) => handleNestedInputChange("idealTempRange", "max", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-2">
                  {/* Nitrogen */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Ideal Nitrogen (N) Range (mg/kg)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min N (e.g. 80)"
                        value={formData.idealNitrogen.min}
                        onChange={(e) => handleNestedInputChange("idealNitrogen", "min", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                      <span className="text-slate-400">-</span>
                      <input
                        type="number"
                        placeholder="Max N (e.g. 200)"
                        value={formData.idealNitrogen.max}
                        onChange={(e) => handleNestedInputChange("idealNitrogen", "max", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  {/* Phosphorus */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Ideal Phosphorus (P) Range (mg/kg)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min P (e.g. 40)"
                        value={formData.idealPhosphorus.min}
                        onChange={(e) => handleNestedInputChange("idealPhosphorus", "min", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                      <span className="text-slate-400">-</span>
                      <input
                        type="number"
                        placeholder="Max P (e.g. 100)"
                        value={formData.idealPhosphorus.max}
                        onChange={(e) => handleNestedInputChange("idealPhosphorus", "max", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  {/* Potassium */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Ideal Potassium (K) Range (mg/kg)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min K (e.g. 50)"
                        value={formData.idealPotassium.min}
                        onChange={(e) => handleNestedInputChange("idealPotassium", "min", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                      <span className="text-slate-400">-</span>
                      <input
                        type="number"
                        placeholder="Max K (e.g. 120)"
                        value={formData.idealPotassium.max}
                        onChange={(e) => handleNestedInputChange("idealPotassium", "max", e.target.value)}
                        className="w-1/2 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55/40 dark:bg-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3 border-t border-slate-105 dark:border-slate-750 pt-5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-650 dark:text-slate-350 font-semibold rounded-xl text-sm hover:bg-slate-55/35 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition cursor-pointer flex items-center gap-1.5"
                >
                  {submitting ? "Processing..." : editCropId ? "Save Changes" : "Create Rule"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md shadow-2xl border border-slate-100 dark:border-slate-700 p-6 animate-scaleUp">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Delete Crop Rule?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Are you sure you want to delete this crop rule? This will permanently remove it from the database and recommendations system.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsDeleteConfirmOpen(false)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold rounded-xl text-sm hover:bg-slate-50 dark:hover:bg-slate-750 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-sm transition cursor-pointer"
              >
                Delete Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCrops;
