// =============================================================================
// Toast.jsx - Toast notification wrapper using react-hot-toast
// Configured with agriculture-themed styling and positioning
// =============================================================================

import { Toaster } from 'react-hot-toast';

const Toast = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={12}
      containerStyle={{
        top: 20,
        right: 20,
      }}
      toastOptions={{
        // Default options for all toasts
        duration: 4000,
        style: {
          borderRadius: '12px',
          padding: '14px 20px',
          fontSize: '14px',
          fontWeight: '500',
          background: '#fff',
          color: '#1e293b',
          boxShadow:
            '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        },

        // Success toast styling
        success: {
          iconTheme: {
            primary: '#22c55e',
            secondary: '#f0fdf4',
          },
          style: {
            border: '1px solid #dcfce7',
          },
        },

        // Error toast styling
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: '#fef2f2',
          },
          style: {
            border: '1px solid #fecaca',
          },
        },
      }}
    />
  );
};

export default Toast;
