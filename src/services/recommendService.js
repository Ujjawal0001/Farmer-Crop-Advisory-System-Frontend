// ============================================
// recommendService.js - Recommendation API Services
// Farmer Crop Advisory System
// ============================================
import API from './api';

export const getRecommendations = async (params) => {
  const { data } = await API.post('/recommend', params);
  return data;
};

export const getRecommendationHistory = async () => {
  const { data } = await API.get('/recommend/history');
  return data;
};



export const deleteRecommendation = async (id) => {
  const { data } = await api.delete(`/recommend/${id}`);
  return data;
};
