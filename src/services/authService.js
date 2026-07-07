// ============================================
// authService.js - Authentication API Requests
// Farmer Crop Advisory System
// ============================================
import API from './api';

export const loginUser = async (credentials) => {
  return await API.post('/auth/login', credentials);
};

export const registerUser = async (userData) => {
  return await API.post('/auth/register', userData);
};
