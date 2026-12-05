/**
 * Concrete REST implementation of AuthServicePort.
 */
export class ApiAuthService {
  constructor(httpClient) {
    this.http = httpClient;
  }

  async login(credentials) {
    const res = await this.http.post('/auth/login', credentials);
    return res?.data;
  }
}

export default ApiAuthService;
