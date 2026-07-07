// Re-export toast from react-hot-toast for consistent usage
import toast from 'react-hot-toast';

export const useToast = () => {
  return {
    success: (message) => toast.success(message, {
      style: { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' },
      iconTheme: { primary: '#22c55e', secondary: '#f0fdf4' }
    }),
    error: (message) => toast.error(message, {
      style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' },
      iconTheme: { primary: '#ef4444', secondary: '#fef2f2' }
    }),
    info: (message) => toast(message, {
      icon: 'ℹ️',
      style: { background: '#eff6ff', color: '#1e40af', border: '1px solid #bfdbfe' }
    }),
    loading: (message) => toast.loading(message)
  };
};

export default useToast;
