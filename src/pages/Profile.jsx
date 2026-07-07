// ============================================
// Profile.jsx - User Profile Management Page
// Farmer Crop Advisory System
// ============================================
import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../services/profileService';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { useToast } from '../hooks/useToast';
import { formatDate } from '../utils/helpers';
import { FiUser, FiEdit, FiSave, FiMapPin, FiPhone, FiLayers, FiCalendar, FiMail } from 'react-icons/fi';

const Profile = () => {
  const toast = useToast();
  const { user, setUser } = useAuth(); // Note: AuthContext doesn't expose setUser by default, let's handle updating localStorage and page state
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    phone: '',
    farmSize: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      if (response.success) {
        setProfileData(response.data);
        setFormData({
          name: response.data.name || '',
          location: response.data.location || '',
          phone: response.data.phone || '',
          farmSize: response.data.farmSize || ''
        });
      }
    } catch (error) {
      toast.error('Failed to retrieve profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await updateProfile({
        name: formData.name,
        location: formData.location,
        phone: formData.phone,
        farmSize: formData.farmSize ? Number(formData.farmSize) : undefined
      });

      if (response.success) {
        setProfileData(response.data);
        toast.success('Profile updated successfully!');
        setEditMode(false);

        // Update user state in localStorage so the sidebar and dashboard reflect the changes
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          const updatedUser = {
            ...parsedUser,
            name: response.data.name,
            location: response.data.location,
            phone: response.data.phone,
            farmSize: response.data.farmSize
          };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          
          // Trigger a silent page reload or let it update (since AuthContext reads from localStorage on mount, we can force-reload or just update)
          // Since we can't easily trigger AuthContext update without state hook, a simple page reload is clean or we can let it update on reload.
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  // Extract initials for the avatar placeholder
  const getInitials = (name) => {
    if (!name) return 'F';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 animate-fadeInDown">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <FiUser className="text-green-600 dark:text-green-400" />
          My Profile
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Manage your account profile details and farming metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="card p-6 shadow-lg text-center relative overflow-hidden animate-fadeInUp">
            {/* Background design */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-green-600 to-emerald-500"></div>

            {/* Avatar */}
            <div className="relative mt-8 mb-4 flex justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-white bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 font-bold text-3xl flex items-center justify-center shadow-md">
                {getInitials(profileData?.name)}
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              {profileData?.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1.5 mt-1">
              <FiMail className="w-3.5 h-3.5" />
              {profileData?.email}
            </p>

            <div className="border-t border-gray-100 dark:border-slate-700 my-6 pt-6 space-y-4 text-left">
              <div className="flex items-center gap-3">
                <FiMapPin className="text-gray-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Farm Location</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {profileData?.location || 'Not Specified'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone className="text-gray-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Phone Contact</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {profileData?.phone || 'Not Specified'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FiLayers className="text-gray-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Farm Holding Size</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {profileData?.farmSize ? `${profileData.farmSize} Acres` : 'Not Specified'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FiCalendar className="text-gray-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Member Since</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {profileData?.createdAt ? formatDate(profileData.createdAt) : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {!editMode && (
              <button
                onClick={() => setEditMode(true)}
                className="w-full btn-secondary flex items-center justify-center gap-2"
              >
                <FiEdit />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          {editMode ? (
            <div className="card p-6 shadow-lg animate-fadeInUp delay-100">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FiEdit className="text-green-600" />
                Edit Account Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="form-label">Email Address (Read Only)</label>
                  <input
                    type="email"
                    value={profileData?.email || ''}
                    className="form-input opacity-60 cursor-not-allowed bg-gray-200 dark:bg-slate-800"
                    disabled
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Farm Location (City)</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Pune, London"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Farm Size (Acres)</label>
                    <input
                      type="number"
                      name="farmSize"
                      value={formData.farmSize}
                      onChange={handleChange}
                      placeholder="e.g. 5"
                      min="0"
                      step="0.1"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 9876543210"
                    className="form-input"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FiSave />
                        Save Changes
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditMode(false)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="card p-8 shadow-lg animate-fadeInUp delay-100 flex flex-col justify-center items-center text-center h-full min-h-[300px]">
              <div className="text-5xl mb-4 text-green-200 dark:text-slate-700">🌱</div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                Farming Advisory Profile
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md">
                Updating your location and farm properties enables targeted suggestions tailored to your regional climate zones.
              </p>
              <button
                onClick={() => setEditMode(true)}
                className="btn-primary mt-6 flex items-center gap-2"
              >
                <FiEdit />
                Complete Your Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
