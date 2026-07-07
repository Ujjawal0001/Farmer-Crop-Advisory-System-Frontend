// =============================================================================
// CropCard.jsx - Crop recommendation card with detailed info and expandable reason
// Props: crop { cropName, cropImage, score, fertilizer, waterRequirement,
//               expectedYield, growingDuration, reason }
// =============================================================================

import { useState } from 'react';
import { FiDroplet, FiClock, FiTrendingUp, FiChevronDown, FiChevronUp, FiPackage } from 'react-icons/fi';
import { getScoreColor, getScoreLabel, getScoreBg } from '../utils/helpers';

const CropCard = ({ crop }) => {
  const [expanded, setExpanded] = useState(false);

  if (!crop) return null;

  const {
    cropName = 'Unknown Crop',
    cropImage = '🌾',
    score = 0,
    fertilizer = 'N/A',
    waterRequirement = 'N/A',
    expectedYield = 'N/A',
    growingDuration = 'N/A',
    reason = 'No additional details available.',
  } = crop;

  const scoreColor = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);
  const scoreBg = getScoreBg(score);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700 overflow-hidden group hover:-translate-y-1">
      {/* ==================== CARD HEADER ==================== */}
      <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 px-6 pt-6 pb-4">
        {/* Score badge */}
        <div className="absolute top-4 right-4">
          <div
            className={`px-3 py-1.5 rounded-full text-sm font-bold shadow-sm ${scoreBg}`}
          >
            {score}%
          </div>
        </div>

        {/* Crop emoji / image */}
        <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-700 shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
          {cropImage.startsWith('http') ? (
            <img
              src={cropImage}
              alt={cropName}
              className="w-12 h-12 object-cover rounded-xl"
            />
          ) : (
            <span className="text-3xl">{cropImage}</span>
          )}
        </div>

        {/* Crop name and score label */}
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          {cropName}
        </h3>
        <span className={`text-sm font-medium ${scoreColor}`}>
          {scoreLabel} Match
        </span>
      </div>

      {/* ==================== CARD BODY ==================== */}
      <div className="px-6 py-5">
        {/* Details grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <DetailItem
            icon={FiClock}
            label="Growing Duration"
            value={growingDuration}
            color="text-blue-500"
          />
          <DetailItem
            icon={FiDroplet}
            label="Water Needed"
            value={waterRequirement}
            color="text-cyan-500"
          />
          <DetailItem
            icon={FiTrendingUp}
            label="Expected Yield"
            value={expectedYield}
            color="text-green-500"
          />
          <DetailItem
            icon={FiPackage}
            label="Fertilizer"
            value={typeof fertilizer === 'string' ? fertilizer : 'See details'}
            color="text-amber-500"
          />
        </div>

        {/* Fertilizer details (if it's an object or long string) */}
        {typeof fertilizer === 'object' && fertilizer !== null && (
          <div className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1.5">
              <FiPackage className="w-3.5 h-3.5" />
              Fertilizer Recommendation
            </p>
            <div className="space-y-1">
              {Object.entries(fertilizer).map(([key, val]) => (
                <p
                  key={key}
                  className="text-xs text-amber-800 dark:text-amber-300"
                >
                  <span className="font-medium capitalize">{key}:</span> {val}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Score progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Compatibility Score
            </span>
            <span className={`text-xs font-bold ${scoreColor}`}>{score}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                score >= 80
                  ? 'bg-gradient-to-r from-green-400 to-green-600'
                  : score >= 60
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                  : score >= 40
                  ? 'bg-gradient-to-r from-orange-400 to-orange-600'
                  : 'bg-gradient-to-r from-red-400 to-red-600'
              }`}
              style={{ width: `${Math.min(score, 100)}%` }}
            />
          </div>
        </div>

        {/* Expandable "Why Recommended" section */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-700/50 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors text-sm font-medium text-gray-600 dark:text-gray-300"
        >
          <span>💡 Why Recommended?</span>
          {expanded ? (
            <FiChevronUp className="w-4 h-4" />
          ) : (
            <FiChevronDown className="w-4 h-4" />
          )}
        </button>

        {/* Expanded reason content */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            expanded ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {reason}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// DetailItem - Sub-component for displaying a single metric
// =============================================================================
const DetailItem = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-start gap-2.5">
    <div className="mt-0.5">
      <Icon className={`w-4 h-4 ${color}`} />
    </div>
    <div>
      <p className="text-xs text-gray-400 dark:text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 truncate">
        {value}
      </p>
    </div>
  </div>
);

export default CropCard;
