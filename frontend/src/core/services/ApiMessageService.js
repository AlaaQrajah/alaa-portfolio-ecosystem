/**
 * Concrete REST implementation of MessageGatewayPort.
 */
export class ApiMessageService {
  constructor(httpClient) {
    this.http = httpClient;
  }

  async send(payload) {
    const res = await this.http.post('/messages', payload);
    return res?.data;
  }

  async getAll() {
    const res = await this.http.get('/messages');
    return res?.data || [];
  }

  async toggleRead(id, isRead) {
    const res = await this.http.patch(`/messages/${id}`, { isRead });
    return res?.data;
  }

  async remove(id) {
    const res = await this.http.delete(`/messages/${id}`);
    return res?.data;
  }
}

export default ApiMessageService;
