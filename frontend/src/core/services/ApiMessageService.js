/**
 * Public contact submission REST gateway.
 */
export class ApiMessageService {
  constructor(httpClient) {
    this.http = httpClient;
  }

  async send(payload) {
    const res = await this.http.post('/messages', payload);
    return res?.data;
  }
}

export default ApiMessageService;
