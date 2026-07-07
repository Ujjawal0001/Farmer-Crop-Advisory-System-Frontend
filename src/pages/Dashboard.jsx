import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getDashboardData } from '../services/soilService';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import { useToast } from '../hooks/useToast';
import { formatDate } from '../utils/helpers';
import { FiLayers, FiBarChart2, FiCalendar, FiUser, FiArrowRight, FiCloud, FiZap } from 'react-icons/fi';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await getDashboardData();
      setDashboardData(data.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getChartData = () => {
    if (!dashboardData?.recentRecommendations?.length) {
      return {
        labels: ['No Data'],
        datasets: [
          {
            data: [1],
            backgroundColor: ['#e5e7eb'],
            borderWidth: 0,
          },
        ],
      };
    }

    const cropCounts = {};
    dashboardData.recentRecommendations.forEach((rec) => {
      if (rec.crops && rec.crops.length > 0) {
        rec.crops.forEach((crop) => {
          const name = crop.name || crop.cropName || 'Unknown';
          cropCounts[name] = (cropCounts[name] || 0) + 1;
        });
      }
    });

    const labels = Object.keys(cropCounts);
    const data = Object.values(cropCounts);
    const colors = [
      '#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6',
      '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1',
    ];

    return {
      labels: labels.length > 0 ? labels : ['No Data'],
      datasets: [
        {
          data: data.length > 0 ? data : [1],
          backgroundColor: data.length > 0 ? colors.slice(0, labels.length) : ['#e5e7eb'],
          borderColor: '#fff',
          borderWidth: 2,
          hoverOffset: 8,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: '#1f2937',
        titleFont: { size: 13 },
        bodyFont: { size: 12 },
        padding: 12,
        cornerRadius: 8,
      },
    },
    cutout: '65%',
  };

  if (loading) return <Loader />;

  const stats = [
    {
      title: 'Total Soil Entries',
      value: dashboardData?.soilCount || 0,
      icon: <FiLayers className="w-6 h-6" />,
      color: 'green',
      bg: 'bg-green-50 dark:bg-green-900/20',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'Recommendations',
      value: dashboardData?.recommendationCount || 0,
      icon: <FiBarChart2 className="w-6 h-6" />,
      color: 'blue',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Member Since',
      value: user?.createdAt ? formatDate(user.createdAt) : 'N/A',
      icon: <FiCalendar className="w-6 h-6" />,
      color: 'amber',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      title: 'Profile',
      value: user?.name || 'Farmer',
      icon: <FiUser className="w-6 h-6" />,
      color: 'purple',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      {/* Welcome Banner */}
      <div className="mb-8 animate-fadeInUp">
        <div className="relative overflow-hidden bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 p-6 sm:p-8 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative z-10">
            <p className="text-green-100 text-sm font-medium mb-1">
              {formatDate(new Date())}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              {getGreeting()}, {user?.name || 'Farmer'}! 👋
            </h1>
            <p className="text-green-50/80 max-w-lg">
              Welcome to your farm dashboard. Here&apos;s an overview of your farming data and recent activity.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              bg={stat.bg}
              iconColor={stat.iconColor}
            />
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Recommendations List */}
        <div className="card p-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Recent Recommendations
            </h2>
            {/* <Link
              to="/history"
              className="text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium flex items-center gap-1 transition-colors"
            >
              View All <FiArrowRight className="w-4 h-4" />
            </Link> */}
          </div>

          {dashboardData?.recentRecommendations?.length > 0 ? (
            <div className="space-y-3">
              {dashboardData.recentRecommendations.slice(0, 5).map((rec, index) => (
                <div
                  key={rec._id || index}
                  className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-lg">
                    🌾
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white truncate">
                      {rec.crops && rec.crops.length > 0
                        ? (rec.crops[0].name || rec.crops[0].cropName || 'Crop')
                        : 'No crop data'}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Score: {rec.crops && rec.crops[0]?.score
                        ? `${(rec.crops[0].score * 100).toFixed(0)}%`
                        : rec.crops && rec.crops[0]?.suitability
                        ? `${rec.crops[0].suitability}%`
                        : 'N/A'}
                    </p>
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                    {rec.createdAt ? formatDate(rec.createdAt) : 'N/A'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">📊</div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">No recommendations yet</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                Get your first crop recommendation to see data here
              </p>
            </div>
          )}
        </div>

        {/* Crop Distribution Chart */}
        <div className="card p-6 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
            Crop Distribution
          </h2>
          <div className="h-72 flex items-center justify-center">
            <Doughnut data={getChartData()} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/dashboard/soil"
            className="group card card-hover p-6 flex items-center gap-4"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
              <FiLayers className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                Soil Info
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Add or view soil data
              </p>
            </div>
            <FiArrowRight className="ml-auto w-5 h-5 text-gray-400 group-hover:text-green-500 group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/dashboard/weather"
            className="group card card-hover p-6 flex items-center gap-4"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
              <FiCloud className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Weather
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Check weather data
              </p>
            </div>
            <FiArrowRight className="ml-auto w-5 h-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/dashboard/recommend"
            className="group card card-hover p-6 flex items-center gap-4"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
              <FiZap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                Get Recommendations
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                AI crop suggestions
              </p>
            </div>
            <FiArrowRight className="ml-auto w-5 h-5 text-gray-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
