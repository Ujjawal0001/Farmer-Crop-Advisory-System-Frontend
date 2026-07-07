// ============================================
// weatherService.js - Weather API Proxy Calls
// Farmer Crop Advisory System
// ============================================
import API from './api';

export const getWeather = async (city) => {
  const { data } = await API.get(`/weather/${encodeURIComponent(city)}`);
  return data;
};
