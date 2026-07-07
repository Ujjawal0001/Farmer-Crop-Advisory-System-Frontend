// ============================================
// chatbotService.js - Chatbot API services
// ============================================

import API from './api';

export const sendChatMessage = async ({ message, history = [] }) => {
  const { data } = await API.post('/chatbot', { message, history });
  return data;
};


