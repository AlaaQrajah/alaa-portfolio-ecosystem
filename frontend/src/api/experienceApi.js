import axiosClient from './axiosClient';

export const experienceApi = {
  getAll: (type = 'all') =>
    axiosClient.get('/experience', {
      params: type && type !== 'all' ? { type } : undefined,
    }),
  create: (payload) => axiosClient.post('/experience', payload),
  update: (id, payload) => axiosClient.put(`/experience/${id}`, payload),
  remove: (id) => axiosClient.delete(`/experience/${id}`),
};

export default experienceApi;
