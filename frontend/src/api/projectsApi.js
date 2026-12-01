import axiosClient from './axiosClient';

export const projectsApi = {
  getAll: (category = 'all') =>
    axiosClient.get('/projects', {
      params: category && category !== 'all' ? { category } : undefined,
    }),
  getById: (id) => axiosClient.get(`/projects/${id}`),
  create: (payload) => axiosClient.post('/projects', payload),
  update: (id, payload) => axiosClient.put(`/projects/${id}`, payload),
  remove: (id) => axiosClient.delete(`/projects/${id}`),
};

export default projectsApi;
