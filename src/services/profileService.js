// ============================================
// profileService.js - User Profile API Services
// Farmer Crop Advisory System
// ============================================
import API from './api';

export const getProfile = async () => {
  const { data } = await API.get('/profile');
  return data;
};

export const updateProfile = async (profileData) => {
  const { data } = await API.put('/profile', profileData);
  return data;
};
