// =============================================================================
// RecommendationCard.jsx - Compact history card for past recommendations
// Props: recommendation { city, weatherData, crops, soilId, createdAt }
//        onDownloadPDF (callback with recommendation object)
// =============================================================================

import { useState } from 'react';
import {
  FiMapPin,
  FiCalendar,
  FiChevronDown,
  FiChevronUp,
  FiDownload,
  FiLayers,
  FiStar,
  FiDroplet,
  FiClock,
} from 'react-icons/fi';
import { formatDate, getScoreColor, getScoreBg } from '../utils/helpers';

const RecommendationCard = ({ recommendation, onDownloadPDF }) => {
  const [expanded, setExpanded] = useState(false);

  if (!recommendation) return null;

  const {
    city = 'Unknown',
    weatherData,
    crops = [],
    soilId,
    createdAt,
  } = recommendation;

  // Get top crop (highest score)
  const topCrop = crops.length > 0
    ? crops.reduce((best, crop) => (crop.score > (best.score || 0) ? crop : best), crops[0])
    : null;

  // Soil type display
  const soilType =
    typeof soilId === 'object' && soilId !== null
      ? soilId.soilType || 'N/A'
      : 'N/A';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-slate-700 overflow-hidden">
      {/* ==================== CARD HEADER ==================== */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          {/* Left: main info */}
          <div className="flex-1 min-w-0">
            {/* City and date */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-sm font-medium">
                <FiMapPin className="w-3.5 h-3.5" />
                {city}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
                <FiCalendar className="w-3.5 h-3.5" />
                {formatDate(createdAt)}
              </span>
            </div>

            {/* Top crop info */}
            {topCrop && (
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <span className="text-xl">
                    {topCrop.cropImage || '🌾'}
                  </span>
                </div>
                <div>
                  <p className="text-base font-semibold text-gray-800 dark:text-white">
                    {topCrop.cropName || 'Top Crop'}
                  </p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold ${getScoreColor(
                        topCrop.score
                      )}`}
                    >
                      {topCrop.score}% match
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      •
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Best recommendation
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Meta tags */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <MetaTag
                icon={FiLayers}
                label={`Soil: ${soilType}`}
                color="bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
              />
              <MetaTag
                icon={FiStar}
                label={`${crops.length} crop${crops.length !== 1 ? 's' : ''}`}
                color="bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400"
              />
              {weatherData && (
                <MetaTag
                  icon={FiDroplet}
                  label={`${weatherData.temperature || weatherData.temp || '--'}°C`}
                  color="bg-cyan-50 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-400"
                />
              )}
            </div>
          </div>

          {/* Right: action buttons */}
          <div className="flex flex-col gap-2 shrink-0">
            {/* Download PDF button */}
            {onDownloadPDF && (
              <button
                onClick={() => onDownloadPDF(recommendation)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 border border-green-200 dark:border-green-800 transition-colors"
                title="Download as PDF"
              >
                <FiDownload className="w-3.5 h-3.5" />
                PDF
              </button>
            )}

            {/* Expand/collapse button */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-slate-700/50 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-600 transition-colors"
            >
              {expanded ? (
                <>
                  <FiChevronUp className="w-3.5 h-3.5" />
                  Less
                </>
              ) : (
                <>
                  <FiChevronDown className="w-3.5 h-3.5" />
                  More
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ==================== EXPANDED CONTENT ==================== */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-gray-100 dark:border-slate-700 px-5 py-4 bg-gray-50/50 dark:bg-slate-800/50">
          {/* Weather summary (if available) */}
          {weatherData && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Weather Conditions
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <MiniStat
                  label="Temperature"
                  value={`${weatherData.temperature || weatherData.temp || '--'}°C`}
                />
                <MiniStat
                  label="Humidity"
                  value={`${weatherData.humidity || '--'}%`}
                />
                <MiniStat
                  label="Wind"
                  value={`${weatherData.windSpeed || weatherData.wind_speed || '--'} m/s`}
                />
                <MiniStat
                  label="Condition"
                  value={weatherData.description || weatherData.weather || '--'}
                />
              </div>
            </div>
          )}

          {/* Soil info (if soilId is populated object) */}
          {typeof soilId === 'object' && soilId !== null && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Soil Details
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <MiniStat label="Type" value={soilId.soilType || '--'} />
                <MiniStat label="pH" value={soilId.ph || '--'} />
                <MiniStat label="Nitrogen" value={soilId.nitrogen || '--'} />
                <MiniStat label="Moisture" value={`${soilId.moisture || '--'}%`} />
              </div>
            </div>
          )}

          {/* All crops list */}
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              All Recommendations ({crops.length})
            </p>
            <div className="space-y-2">
              {crops.map((crop, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{crop.cropImage || '🌾'}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">
                        {crop.cropName || `Crop ${index + 1}`}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
                        {crop.growingDuration && (
                          <span className="flex items-center gap-1">
                            <FiClock className="w-3 h-3" />
                            {crop.growingDuration}
                          </span>
                        )}
                        {crop.waterRequirement && (
                          <span className="flex items-center gap-1">
                            <FiDroplet className="w-3 h-3" />
                            {crop.waterRequirement}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Score badge */}
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${getScoreBg(
                      crop.score
                    )}`}
                  >
                    {crop.score}%
                  </span>
                </div>
              ))}

              {crops.length === 0 && (
                <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">
                  No crop recommendations available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// Sub-components
// =============================================================================

const MetaTag = ({ icon: Icon, label, color }) => (
  <span
    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${color}`}
  >
    <Icon className="w-3 h-3" />
    {label}
  </span>
);

const MiniStat = ({ label, value }) => (
  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700">
    <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">{label}</p>
    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 truncate">
      {value}
    </p>
  </div>
);

export default RecommendationCard;
