// ============================================
// CropRecommendation.jsx - AI Recommendation Page
// Farmer Crop Advisory System
// ============================================
import React, { useState, useEffect } from 'react';
import { getSoilData } from '../services/soilService';
import { getRecommendations } from '../services/recommendService';
import CropCard from '../components/CropCard';
import Loader from '../components/Loader';
import { useToast } from '../hooks/useToast';
import { formatDate } from '../utils/helpers';
import { FiZap, FiDatabase, FiCloud, FiDroplet, FiWind, FiLayers } from 'react-icons/fi';
import { WiThermometer } from 'react-icons/wi';

const CropRecommendation = () => {
  const toast = useToast();
  const [soilEntries, setSoilEntries] = useState([]);
  const [selectedSoilId, setSelectedSoilId] = useState('');
  const [city, setCity] = useState('');
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSoilEntries();
  }, []);

  const fetchSoilEntries = async () => {
    try {
      const response = await getSoilData();
      if (response.success) {
        setSoilEntries(response.data);
        if (response.data.length > 0) {
          setSelectedSoilId(response.data[0]._id);
        }
      }
    } catch (error) {
      toast.error('Failed to load soil entries');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSoilId) {
      toast.error('Please select a soil record first. Create one in Soil Info if empty.');
      return;
    }
    if (!city.trim()) {
      toast.error('Please specify your farming location/city.');
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const response = await getRecommendations({
        soilId: selectedSoilId,
        city: city.trim()
      });

      if (response.success) {
        setResult(response.data);
        toast.success('Crop recommendations generated successfully!');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate recommendations');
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
          <FiZap className="text-amber-500 fill-amber-500 animate-pulse" />
          AI Crop Advisor
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Generate list of suitable crops customized to your soil conditions and local weather.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Recommendation Request Panel */}
        <div className="xl:col-span-1">
          <div className="card p-6 shadow-lg animate-fadeInUp">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
              Parameter Settings
            </h2>

            {soilEntries.length > 0 ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="form-label">Select Soil Entry</label>
                  <select
                    value={selectedSoilId}
                    onChange={(e) => setSelectedSoilId(e.target.value)}
                    className="form-select"
                    required
                  >
                    {soilEntries.map((entry) => (
                      <option key={entry._id} value={entry._id}>
                        {entry.soilType} - {entry.season} ({formatDate(entry.createdAt)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Farming City / Region</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Pune, London"
                    className="form-input"
                    required
                  />
                  <span className="text-xs text-gray-400 mt-1 block">
                    We use this to pull real-time temperature and rainfall.
                  </span>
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
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <FiZap className="w-4 h-4 fill-white" />
                      Get Advisory
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  You need to record at least one soil entry before requesting recommendations.
                </p>
                <a
                  href="/dashboard/soil"
                  className="inline-block btn-secondary text-xs px-4 py-2"
                >
                  Add Soil Entry
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div className="xl:col-span-3">
          {submitting && (
            <div className="card p-12 text-center h-full flex flex-col justify-center items-center">
              <Loader fullScreen={false} />
              <p className="text-gray-600 dark:text-gray-300 font-medium animate-pulse mt-4">
                Crunching soil metrics and fetching climate parameters...
              </p>
            </div>
          )}

          {result && !submitting && (
            <div className="space-y-6 animate-fadeInUp">
              {/* Weather Summary Card */}
              <div className="card p-6 shadow-md bg-gradient-to-r from-emerald-50 to-green-50 dark:from-slate-800 dark:to-slate-800 border border-green-100 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <FiCloud className="text-green-600" />
                      Weather Summary: {result.city}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      WeatherData parsed from OpenWeather.
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-950/40 px-3 py-1 rounded-full w-max">
                    Analyzed on {formatDate(result.createdAt)}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                      <WiThermometer className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Temperature</p>
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                        {result.weatherData?.temp}°C
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                      <FiDroplet className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Humidity</p>
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                        {result.weatherData?.humidity}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                      <FiDroplet className="w-5 h-5 text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Rainfall</p>
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                        {result.weatherData?.rainfall || 0} mm
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                      <FiWind className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Wind Speed</p>
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                        {result.weatherData?.windSpeed || 0} m/s
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Crop list */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <FiLayers className="text-green-600" />
                  Recommended Crops
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {result.crops && result.crops.length > 0 ? (
                    result.crops.map((crop, index) => (
                      <CropCard key={crop.cropName || index} crop={crop} />
                    ))
                  ) : (
                    <div className="col-span-2 text-center py-12 card bg-white dark:bg-slate-800">
                      <p className="text-gray-500 dark:text-gray-400">
                        No highly compatible crops found for these metrics. Try reviewing your soil ph or season parameters.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {!result && !submitting && (
            <div className="card p-12 text-center h-full flex flex-col justify-center items-center border-dashed border-2">
              <div className="text-6xl mb-4">🌾</div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                Awaiting Parameter Settings
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
                Configure your active soil profile and location on the left panel and click &quot;Get Advisory&quot; to execute our crop suitability recommendation algorithm.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropRecommendation;
