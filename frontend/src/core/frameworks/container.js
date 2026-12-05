import { createHttpClient } from '../services/httpClient.js';
import { ApiPortfolioService } from '../services/ApiPortfolioService.js';
import { ApiAuthService } from '../services/ApiAuthService.js';
import { ApiMessageService } from '../services/ApiMessageService.js';
import { FallbackPortfolioRepository } from '../services/FallbackPortfolioRepository.js';
import { createPortfolioQueryUseCases } from '../useCases/GetPortfolioDataUseCase.js';
import { createAuthenticateAdminUseCase } from '../useCases/AuthenticateAdminUseCase.js';
import { createManageProjectsUseCase } from '../useCases/ManageProjectsUseCase.js';
import { createManageSkillsUseCase } from '../useCases/ManageSkillsUseCase.js';
import { createManageExperienceUseCase } from '../useCases/ManageExperienceUseCase.js';
import { createManageProfileUseCase } from '../useCases/ManageProfileUseCase.js';
import { createContactMessagesUseCase } from '../useCases/ContactMessagesUseCase.js';
import { useAppStore } from '../adapters/appStore.js';

/**
 * Composition Root: instantiates concrete services and injects them into useCases.
 */
export function createCoreContainer() {
  const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const httpClient = createHttpClient({
    baseURL,
    getToken: () => useAppStore.getState().token,
    getLang: () => useAppStore.getState().lang,
    onUnauthorized: () => {
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
        useAppStore.getState().logout();
      }
    },
  });

  const portfolioRepository = new ApiPortfolioService(httpClient);
  const authService = new ApiAuthService(httpClient);
  const messageGateway = new ApiMessageService(httpClient);
  const fallbackRepository = new FallbackPortfolioRepository();

  const useCases = {
    portfolioQueries: createPortfolioQueryUseCases({
      portfolioRepository,
      fallbackRepository,
    }),
    authenticateAdmin: createAuthenticateAdminUseCase({ authService }),
    manageProjects: createManageProjectsUseCase({ portfolioRepository }),
    manageSkills: createManageSkillsUseCase({ portfolioRepository }),
    manageExperience: createManageExperienceUseCase({ portfolioRepository }),
    manageProfile: createManageProfileUseCase({ portfolioRepository }),
    contactMessages: createContactMessagesUseCase({ messageGateway }),
  };

  return { useCases };
}

export const coreContainer = createCoreContainer();
export default coreContainer;
