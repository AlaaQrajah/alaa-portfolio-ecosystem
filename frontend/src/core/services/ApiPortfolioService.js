/**
 * Public Portfolio REST client (read-only portfolio endpoints).
 */
export class ApiPortfolioService {
  constructor(httpClient) {
    this.http = httpClient;
  }

  async getProfile() {
    const res = await this.http.get('/profile');
    return res?.data;
  }

  async getProjects(category = 'all') {
    const res = await this.http.get('/projects', {
      params: category && category !== 'all' ? { category } : undefined,
    });
    return res?.data || [];
  }

  async getSkills() {
    const res = await this.http.get('/skills');
    return res?.data || [];
  }

  async getExperience(type = 'all') {
    const res = await this.http.get('/experience', {
      params: type && type !== 'all' ? { type } : undefined,
    });
    return res?.data || [];
  }
}

export default ApiPortfolioService;
