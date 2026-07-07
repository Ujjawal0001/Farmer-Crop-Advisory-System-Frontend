import API from './api';

/**
 * Get all registered farmers (users with role === 'user')
 */
export const getAdminUsers = async () => {
  const { data } = await API.get('/admin/users');
  return data;
};

/**
 * Toggle a farmer's isActive status (deactivate/activate)
 */
export const toggleUserStatus = async (userId) => {
  const { data } = await API.put(`/admin/users/${userId}/toggle-status`);
  return data;
};

/**
 * Get all soil logs and advisory recommendations for a specific farmer
 */
export const getUserReports = async (userId) => {
  const { data } = await API.get(`/admin/users/${userId}/reports`);
  return data;
};
