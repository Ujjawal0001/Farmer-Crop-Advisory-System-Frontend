// =============================================================================
// Loader.jsx - Animated loading spinner with agriculture theme
// Features: Full-screen or inline mode, spinning border, pulsing leaf icon
// =============================================================================

const Loader = ({ fullScreen = true }) => {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? 'min-h-screen' : 'py-20'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Spinning ring with leaf icon */}
        <div className="relative">
          <div className="w-16 h-16 border-4 border-green-200 dark:border-green-900 rounded-full animate-spin border-t-green-600 dark:border-t-green-400"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🌱</span>
          </div>
        </div>

        {/* Pulsing loading text */}
        <p className="text-green-700 dark:text-green-400 font-medium animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default Loader;
