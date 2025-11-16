import axiosInstance from '../axios.config';

export const authService = {
  initiateGithubLogin: () => {
    const backendUrl = import.meta.env.VITE_API_BASE_URL;
    window.location.href = `${backendUrl}/auth/github`;
  },

  getCurrentUser: async () => {
    const response = await axiosInstance.get('/auth/me');
    return response.data;
  },

  logout: async () => {
    try {
      const response = await axiosInstance.post('/auth/logout');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  verifyToken: async (token: string) => {
    try {
      const response = await axiosInstance.get('/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return { valid: true, user: response.data.user };
    } catch (error) {
      return { valid: false, user: null };
    }
  },
  // Refresh user data
  refreshUser: async () => {
    const response = await axiosInstance.get('/auth/me');
    return response.data;
  },
};
