// ============================================
// Weather.jsx - Weather Search and Info Page
// Farmer Crop Advisory System
// ============================================
import React, { useState } from 'react';
import { getWeather } from '../services/weatherService';
import WeatherCard from '../components/WeatherCard';
import Loader from '../components/Loader';
import { useToast } from '../hooks/useToast';
import { FiSearch, FiCloud } from 'react-icons/fi';
import {
  WiThermometer,
  WiHumidity,
  WiBarometer,
  WiStrongWind,
  WiRain,
  WiFog,
  WiCloudy
} from 'react-icons/wi';

const Weather = () => {
  const toast = useToast();
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) {
      toast.error('Please enter a city name');
      return;
    }

    setLoading(true);
    try {
      const response = await getWeather(city);
      if (response.success) {
        setWeather(response.data);
        toast.success(`Weather details loaded for ${response.data.city}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8 animate-scaleIn">
      {/* Header */}
      <div className="mb-8 animate-fadeInDown">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <FiCloud className="text-blue-500" />
          Real-time Weather Info
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Check local weather to determine crop irrigation and sowing times.
        </p>
      </div>

      {/* Search form */}
      <div className="card p-6 mb-8 max-w-2xl animate-fadeInUp">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search by city (e.g. Pune, London)..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="form-input pl-10"
              disabled={loading}
            />
            <FiSearch className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary sm:w-auto w-full flex items-center justify-center gap-2"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {/* Loader */}
      {loading && <Loader fullScreen={false} />}

      {/* Weather Results */}
      {weather && !loading && (
        <div className="space-y-8 animate-fadeInUp">
          {/* Main Info Header Card */}
          <div className="card bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500 text-white p-6 sm:p-8 relative overflow-hidden shadow-xl">
            {/* Background elements */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute left-1/3 bottom-0 w-48 h-48 bg-white/5 rounded-full blur-3xl translate-y-1/2"></div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <span className="text-xs font-semibold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                  Current Weather
                </span>
                <h2 className="text-3xl font-extrabold mt-3">
                  {weather.city}, {weather.country}
                </h2>
                <p className="text-blue-100 mt-1 capitalize text-sm">
                  {weather.weatherDescription}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weatherIcon}@2x.png`}
                  alt={weather.weatherCondition}
                  className="w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm"
                />
                <div>
                  <div className="text-5xl font-black">{weather.temp}°C</div>
                  <div className="text-xs text-blue-100">
                    Feels like {weather.feelsLike}°C
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <WeatherCard
              icon={WiThermometer}
              title="Temperature"
              value={`${weather.tempMin} / ${weather.weatherCondition === 'Clear' ? weather.tempMax : weather.temp}`}
              unit="°C"
              color="red"
            />
            <WeatherCard
              icon={WiThermometer}
              title="Feels Like"
              value={weather.feelsLike}
              unit="°C"
              color="orange"
            />
            <WeatherCard
              icon={WiHumidity}
              title="Humidity"
              value={weather.humidity}
              unit="%"
              color="blue"
            />
            <WeatherCard
              icon={WiBarometer}
              title="Pressure"
              value={weather.pressure}
              unit="hPa"
              color="purple"
            />
            <WeatherCard
              icon={WiStrongWind}
              title="Wind Speed"
              value={weather.windSpeed}
              unit="m/s"
              color="cyan"
            />
            <WeatherCard
              icon={WiRain}
              title="Precipitation"
              value={weather.rainfall}
              unit="mm"
              color="sky"
            />
            <WeatherCard
              icon={WiFog}
              title="Visibility"
              value={weather.visibility.toFixed(1)}
              unit="km"
              color="amber"
            />
            <WeatherCard
              icon={WiCloudy}
              title="Clouds"
              value={weather.clouds}
              unit="%"
              color="green"
            />
          </div>
        </div>
      )}

      {/* Search Prompt State */}
      {!weather && !loading && (
        <div className="card p-12 text-center max-w-2xl mx-auto border-dashed border-2 mt-8">
          <div className="text-6xl mb-4">🌦️</div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
            No City Selected
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
            Please enter a city name in the input above to retrieve active weather reports, rainfall levels, and humidity conditions.
          </p>
        </div>
      )}
    </div>
  );
};

export default Weather;
