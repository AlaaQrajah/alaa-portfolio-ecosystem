/**
 * Concrete REST implementation of PortfolioRepositoryPort backed by Axios.
 */
export class ApiPortfolioService {
  constructor(httpClient) {
    this.http = httpClient;
  }

  async getProfile() {
    const res = await this.http.get('/profile');
    return res?.data;
  }

  async updateProfile(payload) {
    const res = await this.http.put('/profile', payload);
    return res?.data;
  }

  async getProjects(category = 'all') {
    const res = await this.http.get('/projects', {
      params: category && category !== 'all' ? { category } : undefined,
    });
    return res?.data || [];
  }

  async createProject(payload) {
    const res = await this.http.post('/projects', payload);
    return res?.data;
  }

  async updateProject(id, payload) {
    const res = await this.http.put(`/projects/${id}`, payload);
    return res?.data;
  }

  async deleteProject(id) {
    const res = await this.http.delete(`/projects/${id}`);
    return res?.data;
  }

  async getSkills() {
    const res = await this.http.get('/skills');
    return res?.data || [];
  }

  async createSkill(payload) {
    const res = await this.http.post('/skills', payload);
    return res?.data;
  }

  async updateSkill(id, payload) {
    const res = await this.http.put(`/skills/${id}`, payload);
    return res?.data;
  }

  async deleteSkill(id) {
    const res = await this.http.delete(`/skills/${id}`);
    return res?.data;
  }

  async getExperience(type = 'all') {
    const res = await this.http.get('/experience', {
      params: type && type !== 'all' ? { type } : undefined,
    });
    return res?.data || [];
  }

  async createExperience(payload) {
    const res = await this.http.post('/experience', payload);
    return res?.data;
  }

  async updateExperience(id, payload) {
    const res = await this.http.put(`/experience/${id}`, payload);
    return res?.data;
  }

  async deleteExperience(id) {
    const res = await this.http.delete(`/experience/${id}`);
    return res?.data;
  }

  async getHealth() {
    const res = await this.http.get('/health');
    return res?.data;
  }

  async seedDatabase() {
    const res = await this.http.post('/seed');
    return res?.data;
  }
}

export default ApiPortfolioService;
