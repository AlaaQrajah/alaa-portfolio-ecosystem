import test from 'node:test';
import assert from 'node:assert/strict';
import { createPortfolioQueryUseCases } from '../useCases/GetPortfolioDataUseCase.js';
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
});

test('ContactMessagesUseCase validates message payload before gateway call', async () => {
  const messageGateway = {
    async send(payload) {
      return { _id: 'm1', ...payload };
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
