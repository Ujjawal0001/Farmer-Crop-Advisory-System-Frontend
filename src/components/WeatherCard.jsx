// =============================================================================
// WeatherCard.jsx - Weather metric display card with animated icon
// Props: icon (component), title, value, unit, color
// =============================================================================

const WeatherCard = ({ icon: Icon, title, value, unit, color = 'blue' }) => {
  // Pre-defined color variant classes (Tailwind won't generate dynamic classes)
  const colorVariants = {
    blue: {
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400',
    },
    green: {
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-600 dark:text-green-400',
    },
    amber: {
      bg: 'bg-amber-100 dark:bg-amber-900/30',
      text: 'text-amber-600 dark:text-amber-400',
    },
    purple: {
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      text: 'text-purple-600 dark:text-purple-400',
    },
    red: {
      bg: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-600 dark:text-red-400',
    },
    cyan: {
      bg: 'bg-cyan-100 dark:bg-cyan-900/30',
      text: 'text-cyan-600 dark:text-cyan-400',
    },
    orange: {
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      text: 'text-orange-600 dark:text-orange-400',
    },
    sky: {
      bg: 'bg-sky-100 dark:bg-sky-900/30',
      text: 'text-sky-600 dark:text-sky-400',
    },
  };

  const variant = colorVariants[color] || colorVariants.blue;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100 dark:border-slate-700 group hover:-translate-y-1">
      {/* Header with icon and title */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`p-2 rounded-lg ${variant.bg} group-hover:scale-110 transition-transform duration-300`}
        >
          {Icon && <Icon className={`w-5 h-5 ${variant.text}`} />}
        </div>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </span>
      </div>

      {/* Value display */}
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-gray-800 dark:text-white">
          {value !== undefined && value !== null ? value : '--'}
        </span>
        {unit && (
          <span className="text-sm text-gray-400 dark:text-gray-500">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
