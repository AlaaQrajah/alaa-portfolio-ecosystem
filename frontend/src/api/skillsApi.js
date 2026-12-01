import axiosClient from './axiosClient';

export const skillsApi = {
  getAll: () => axiosClient.get('/skills'),
  create: (payload) => axiosClient.post('/skills', payload),
  update: (id, payload) => axiosClient.put(`/skills/${id}`, payload),
  remove: (id) => axiosClient.delete(`/skills/${id}`),
};

export default skillsApi;
