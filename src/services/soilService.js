// ============================================
// soilService.js - Soil and Dashboard API Services
// Farmer Crop Advisory System
// ============================================
import API from './api';

export const addSoilData = async (soilData) => {
  const { data } = await API.post('/soil', soilData);
  return data;
};

export const getSoilData = async () => {
  const { data } = await API.get('/soil');
  return data;
};

export const getDashboardData = async () => {
  const { data } = await API.get('/dashboard');
  return data;
};
