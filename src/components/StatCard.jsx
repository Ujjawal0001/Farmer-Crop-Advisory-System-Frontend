// =============================================================================
// StatCard.jsx - Dashboard statistics card with icon and hover animation
// Props: title, value, icon (component), color, subtitle
// =============================================================================

const StatCard = ({ title, value, icon, color = 'green', subtitle }) => {
  // Color variant classes for icon background and text
  const colorClasses = {
    green:
      'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    amber:
      'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    purple:
      'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    red: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    cyan: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400',
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 p-6 border border-gray-100 dark:border-slate-700">
      <div className="flex items-center gap-4">
        {/* Icon with colored background */}
        <div
          className={`p-3 rounded-xl ${
            colorClasses[color] || colorClasses.green
          }`}
        >
          {icon}
        </div>

        {/* Text content */}
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
