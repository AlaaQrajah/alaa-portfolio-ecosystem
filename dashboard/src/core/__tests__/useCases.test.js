import test from 'node:test';
import assert from 'node:assert/strict';
import { createPortfolioQueryUseCases } from '../useCases/GetPortfolioDataUseCase.js';
import { createAuthenticateAdminUseCase } from '../useCases/AuthenticateAdminUseCase.js';
import { createManageProjectsUseCase } from '../useCases/ManageProjectsUseCase.js';
import { createContactMessagesUseCase } from '../useCases/ContactMessagesUseCase.js';

test('GetPortfolioDataUseCase falls back gracefully when live repository fails', async () => {
  const failingRepo = {
    async getProfile() {
      throw new Error('Network offline');
    },
    async getProjects() {
      return [];
    },
    async getSkills() {
      throw new Error('Timeout');
    },
    async getExperience() {
      return [];
    },
    async getHealth() {
      throw new Error('Offline');
    },
  };

  const fallbackRepo = {
    getProfile: () => ({ name: { en: 'Alaa', ar: 'علاء' } }),
    getProjects: () => [{ _id: 'fb-1' }],
    getSkills: () => [{ name: 'React.js' }],
    getExperience: () => [{ _id: 'exp-1' }],
  };

  const queries = createPortfolioQueryUseCases({
    portfolioRepository: failingRepo,
    fallbackRepository: fallbackRepo,
  });

  const profileRes = await queries.getProfile();
  assert.equal(profileRes.ok, true);
  assert.equal(profileRes.meta.isFallback, true);
  assert.equal(profileRes.value.name.en, 'Alaa');

  const projectsRes = await queries.getProjects();
  assert.equal(projectsRes.value.length, 1);
  assert.equal(projectsRes.meta.isFallback, true);

  const healthRes = await queries.getHealth();
  assert.equal(healthRes.value.status, 'offline');
});

test('AuthenticateAdminUseCase validates credentials and handles gateway errors via Result', async () => {
  let calledWith = null;
  const authService = {
    async login(creds) {
      calledWith = creds;
      return { token: 'jwt_token_123', user: { email: creds.email } };
    },
  };

  const authenticate = createAuthenticateAdminUseCase({ authService });

  const badResult = await authenticate({ email: 'bad', password: '12' });
  assert.equal(badResult.ok, false);
  assert.equal(calledWith, null);

  const okResult = await authenticate({ email: 'ALAA@test.com', password: 'password123' });
  assert.equal(okResult.ok, true);
  assert.equal(okResult.value.token, 'jwt_token_123');
  assert.equal(calledWith.email, 'alaa@test.com');
});

test('ManageProjectsUseCase validates input before calling repository', async () => {
  let createdPayload = null;
  const portfolioRepository = {
    async createProject(payload) {
      createdPayload = payload;
      return { _id: 'p1', ...payload };
    },
  };

  const useCase = createManageProjectsUseCase({ portfolioRepository });

  const invalid = await useCase.create({ title: { en: '', ar: '' } });
  assert.equal(invalid.ok, false);
  assert.equal(createdPayload, null);

  const valid = await useCase.create({
    title: { en: 'Game App', ar: 'تطبيق ألعاب' },
    description: { en: 'Interactive hub', ar: 'منصة تفاعلية' },
    category: 'frontend',
    techStack: ['React.js'],
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.value._id, 'p1');
});

test('ContactMessagesUseCase validates message payload before gateway call', async () => {
  const messageGateway = {
    async send(payload) {
      return { _id: 'm1', ...payload };
    },
    async getAll() {
      return [{ _id: 'm1', isRead: false }];
    },
    async toggleRead(id, isRead) {
      return { _id: id, isRead };
    },
    async remove(id) {
      return { _id: id };
    },
  };

  const messages = createContactMessagesUseCase({ messageGateway });
  const failRes = await messages.send({ name: 'A', email: 'bad', subject: '', message: '' });
  assert.equal(failRes.ok, false);

  const okRes = await messages.send({
    name: 'Omar',
    email: 'omar@example.com',
    subject: 'Project Inquiry',
    message: 'Interested in collaborating with you.',
  });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.value._id, 'm1');
});
