// ============================================
// History.jsx - Recommendation History Page
// Farmer Crop Advisory System
// ============================================
import React, { useState, useEffect } from 'react';
import { getRecommendationHistory } from '../services/recommendService';
import RecommendationCard from '../components/RecommendationCard';
import Loader from '../components/Loader';
import { useToast } from '../hooks/useToast';
import { exportRecommendationPDF } from '../utils/pdfExport';
import { FiSearch, FiFilter, FiClock, FiInbox } from 'react-icons/fi';

const SEASONS = ['All', 'Kharif', 'Rabi', 'Zaid', 'Whole Year'];

const History = () => {
  const toast = useToast();
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('All');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await getRecommendationHistory();
      if (response.success) {
        setHistory(response.data);
        setFilteredHistory(response.data);
      }
    } catch (error) {
      toast.error('Failed to retrieve advisory history');
    } finally {
      setLoading(false);
    }
  };

  // Run client-side filtering whenever search term or season filter changes
  useEffect(() => {
    let result = history;

    // Filter by season
    if (selectedSeason !== 'All') {
      result = result.filter(
        (rec) => rec.soilId && rec.soilId.season === selectedSeason
      );
    }

    // Filter by search term (city name or crop names)
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter((rec) => {
        const matchesCity = rec.city.toLowerCase().includes(term);
        const matchesCrops = rec.crops.some((crop) =>
          (crop.cropName || crop.name || '').toLowerCase().includes(term)
        );
        return matchesCity || matchesCrops;
      });
    }

    setFilteredHistory(result);
  }, [searchTerm, selectedSeason, history]);

  const handleDownloadPDF = (recommendation) => {
    try {
      exportRecommendationPDF(recommendation);
      toast.success(`PDF report downloaded for ${recommendation.city}`);
    } catch (error) {
      toast.error('Could not generate PDF download');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 animate-fadeInDown">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <FiClock className="text-green-600 dark:text-green-400" />
          Advisory History
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Access and download your generated crop recommendation records.
        </p>
      </div>

      {/* Filter Row */}
      <div className="card p-6 mb-8 animate-fadeInUp">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search bar */}
          <div className="md:col-span-2 relative">
            <input
              type="text"
              placeholder="Search by city or crop name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input pl-10"
            />
            <FiSearch className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
          </div>

          {/* Season select */}
          <div className="relative">
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="form-select"
            >
              {SEASONS.map((season) => (
                <option key={season} value={season}>
                  {season === 'All' ? 'All Seasons' : `${season} Season`}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-3.5 pointer-events-none text-gray-400">
              <FiFilter className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* History Grid */}
      {filteredHistory.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeInUp delay-100">
          {filteredHistory.map((rec) => (
            <RecommendationCard
              key={rec._id}
              recommendation={rec}
              onDownloadPDF={handleDownloadPDF}
            />
          ))}
        </div>
      ) : (
        <div className="card p-16 text-center max-w-xl mx-auto border-dashed border-2 mt-8 animate-fadeInUp">
          <div className="text-5xl mb-4 text-gray-300 dark:text-slate-700">
            <FiInbox className="mx-auto" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
            No Records Found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm mx-auto">
            We couldn&apos;t find any past recommendations matching your search query or season criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default History;
