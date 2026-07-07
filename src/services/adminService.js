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

/**
 * Get all crop rules from the database
 */
export const getAdminCrops = async () => {
  const { data } = await API.get('/admin/crops');
  return data;
};

/**
 * Create a new crop rule
 */
export const createCropRule = async (cropData) => {
  const { data } = await API.post('/admin/crops', cropData);
  return data;
};

/**
 * Update an existing crop rule
 */
export const updateCropRule = async (cropId, cropData) => {
  const { data } = await API.put(`/admin/crops/${cropId}`, cropData);
  return data;
};

/**
 * Delete a crop rule
 */
export const deleteCropRule = async (cropId) => {
  const { data } = await API.delete(`/admin/crops/${cropId}`);
  return data;
};

/**
 * Get system statistics and registration metrics for Admin dashboard
 */
export const getAdminStats = async () => {
  const { data } = await API.get('/admin/stats');
  return data;
};

/**
 * Get all soil logs in the system for admin analytics
 */
export const getAdminSoils = async () => {
  const { data } = await API.get('/admin/soils');
  return data;
};
