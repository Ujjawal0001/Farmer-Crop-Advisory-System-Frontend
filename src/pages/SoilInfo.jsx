// ============================================
// SoilInfo.jsx - Soil Entry and List Page
// Farmer Crop Advisory System
// ============================================
import React, { useState, useEffect } from 'react';
import { addSoilData, getSoilData } from '../services/soilService';
import Loader from '../components/Loader';
import { useToast } from '../hooks/useToast';
import { formatDate } from '../utils/helpers';
import { FiPlus, FiDatabase, FiLayers } from 'react-icons/fi';

const SOIL_TYPES = [
  'Alluvial',
  'Black',
  'Red',
  'Laterite',
  'Sandy',
  'Clay',
  'Loamy',
  'Silt'
];

const SEASONS = ['Kharif', 'Rabi', 'Zaid', 'Whole Year'];

const SoilInfo = () => {
  const toast = useToast();
  const [soilEntries, setSoilEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    soilType: 'Loamy',
    ph: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    moisture: '',
    landArea: '',
    season: 'Kharif'
  });

  useEffect(() => {
    fetchSoilEntries();
  }, []);

  const fetchSoilEntries = async () => {
    try {
      const response = await getSoilData();
      if (response.success) {
        setSoilEntries(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch soil entries');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Basic Validation
    const phVal = parseFloat(formData.ph);
    if (phVal < 0 || phVal > 14) {
      toast.error('pH value must be between 0 and 14');
      setSubmitting(false);
      return;
    }

    const moistureVal = parseFloat(formData.moisture);
    if (moistureVal < 0 || moistureVal > 100) {
      toast.error('Moisture percentage must be between 0 and 100');
      setSubmitting(false);
      return;
    }

    try {
      const response = await addSoilData({
        ...formData,
        ph: phVal,
        nitrogen: Number(formData.nitrogen),
        phosphorus: Number(formData.phosphorus),
        potassium: Number(formData.potassium),
        moisture: moistureVal,
        landArea: Number(formData.landArea)
      });

      if (response.success) {
        toast.success('Soil data entry added successfully!');
        // Reset form keeping selectors
        setFormData({
          soilType: 'Loamy',
          ph: '',
          nitrogen: '',
          phosphorus: '',
          potassium: '',
          moisture: '',
          landArea: '',
          season: 'Kharif'
        });
        // Refresh list
        fetchSoilEntries();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save soil entry');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 animate-fadeInDown">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <FiLayers className="text-green-600 dark:text-green-400" />
          Soil Information
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Input and monitor your land&apos;s soil health metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Entry Form */}
        <div className="xl:col-span-1">
          <div className="card p-6 shadow-lg animate-fadeInUp">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <FiPlus className="text-green-600" />
              New Soil Record
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="form-label">Soil Type</label>
                <div className="relative">
                  <select
                    name="soilType"
                    value={formData.soilType}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    {SOIL_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="form-label">Soil pH (0.0 - 14.0)</label>
                <input
                  type="number"
                  name="ph"
                  value={formData.ph}
                  onChange={handleChange}
                  step="0.1"
                  min="0"
                  max="14"
                  placeholder="e.g. 6.5"
                  className="form-input"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="form-label text-xs">Nitrogen (N)</label>
                  <input
                    type="number"
                    name="nitrogen"
                    value={formData.nitrogen}
                    onChange={handleChange}
                    min="0"
                    placeholder="mg/kg"
                    className="form-input text-sm px-2"
                    required
                  />
                </div>
                <div>
                  <label className="form-label text-xs">Phosphorus (P)</label>
                  <input
                    type="number"
                    name="phosphorus"
                    value={formData.phosphorus}
                    onChange={handleChange}
                    min="0"
                    placeholder="mg/kg"
                    className="form-input text-sm px-2"
                    required
                  />
                </div>
                <div>
                  <label className="form-label text-xs">Potassium (K)</label>
                  <input
                    type="number"
                    name="potassium"
                    value={formData.potassium}
                    onChange={handleChange}
                    min="0"
                    placeholder="mg/kg"
                    className="form-input text-sm px-2"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Moisture (%)</label>
                <input
                  type="number"
                  name="moisture"
                  value={formData.moisture}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  placeholder="e.g. 45"
                  className="form-input"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Land Area (Acres)</label>
                  <input
                    type="number"
                    name="landArea"
                    value={formData.landArea}
                    onChange={handleChange}
                    min="0.1"
                    step="0.1"
                    placeholder="e.g. 2.5"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Season</label>
                  <select
                    name="season"
                    value={formData.season}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    {SEASONS.map((season) => (
                      <option key={season} value={season}>
                        {season}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary mt-6 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <FiDatabase />
                    Save Record
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* History Table */}
        <div className="xl:col-span-2">
          <div className="card p-6 shadow-lg animate-fadeInUp delay-100 h-full flex flex-col">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
              Saved Soil Entries
            </h2>

            {soilEntries.length > 0 ? (
              <div className="table-container flex-1">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Soil Type</th>
                      <th>pH</th>
                      <th>N</th>
                      <th>P</th>
                      <th>K</th>
                      <th>Moisture</th>
                      <th>Season</th>
                      <th>Area (Acres)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {soilEntries.map((entry) => (
                      <tr key={entry._id}>
                        <td>{formatDate(entry.createdAt)}</td>
                        <td className="font-semibold text-green-700 dark:text-green-400">
                          {entry.soilType}
                        </td>
                        <td>{entry.ph.toFixed(1)}</td>
                        <td>{entry.nitrogen}</td>
                        <td>{entry.phosphorus}</td>
                        <td>{entry.potassium}</td>
                        <td>{entry.moisture}%</td>
                        <td>{entry.season}</td>
                        <td>{entry.landArea}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-20 flex-1 flex flex-col justify-center items-center">
                <div className="text-5xl mb-4">🌱</div>
                <p className="text-gray-500 dark:text-gray-400 font-medium">
                  No soil records yet
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 max-w-sm">
                  Add your first soil record using the form on the left to start analyzing.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoilInfo;
