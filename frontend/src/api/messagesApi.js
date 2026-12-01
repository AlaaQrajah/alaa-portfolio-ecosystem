import axiosClient from './axiosClient';

export const messagesApi = {
  send: (payload) => axiosClient.post('/messages', payload),
  getAll: () => axiosClient.get('/messages'),
  toggleRead: (id, isRead) => axiosClient.patch(`/messages/${id}`, { isRead }),
  remove: (id) => axiosClient.delete(`/messages/${id}`),
};

export default messagesApi;
