import axiosClient from './axiosClient';

export const authApi = {
  login: (credentials) => axiosClient.post('/auth/login', credentials),
  getHealth: () => axiosClient.get('/health'),
  getProfile: () => axiosClient.get('/profile'),
  updateProfile: (payload) => axiosClient.put('/profile', payload),
  seedDatabase: () => axiosClient.post('/seed'),
};

export default authApi;
