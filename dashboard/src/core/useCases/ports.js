/**
 * Dependency Inversion Port Contracts for core/useCases.
 * Concrete implementations live in core/services/ and are wired in core/frameworks/container.js.
 *
 * @typedef {Object} PortfolioRepositoryPort
 * @property {() => Promise<Object>} getProfile
 * @property {(payload: Object) => Promise<Object>} updateProfile
 * @property {(category?: string) => Promise<Array>} getProjects
 * @property {(payload: Object) => Promise<Object>} createProject
 * @property {(id: string, payload: Object) => Promise<Object>} updateProject
 * @property {(id: string) => Promise<Object>} deleteProject
 * @property {() => Promise<Array>} getSkills
 * @property {(payload: Object) => Promise<Object>} createSkill
 * @property {(id: string, payload: Object) => Promise<Object>} updateSkill
 * @property {(id: string) => Promise<Object>} deleteSkill
 * @property {(type?: string) => Promise<Array>} getExperience
 * @property {(payload: Object) => Promise<Object>} createExperience
 * @property {(id: string, payload: Object) => Promise<Object>} updateExperience
 * @property {(id: string) => Promise<Object>} deleteExperience
 * @property {() => Promise<Object>} getHealth
 * @property {() => Promise<Object>} seedDatabase
 *
 * @typedef {Object} AuthServicePort
 * @property {(credentials: { email: string, password: string }) => Promise<{ token: string, user: Object }>} login
 *
 * @typedef {Object} MessageGatewayPort
 * @property {(payload: Object) => Promise<Object>} send
 * @property {() => Promise<Array>} getAll
 * @property {(id: string, isRead: boolean) => Promise<Object>} toggleRead
 * @property {(id: string) => Promise<Object>} remove
 */
export const PORT_CONTRACTS = Object.freeze({
  PORTFOLIO_REPOSITORY: 'PortfolioRepositoryPort',
  AUTH_SERVICE: 'AuthServicePort',
  MESSAGE_GATEWAY: 'MessageGatewayPort',
});
