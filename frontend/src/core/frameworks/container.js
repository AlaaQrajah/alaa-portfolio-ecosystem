import { createHttpClient } from '../services/httpClient.js';
import { ApiPortfolioService } from '../services/ApiPortfolioService.js';
import { ApiMessageService } from '../services/ApiMessageService.js';
import { FallbackPortfolioRepository } from '../services/FallbackPortfolioRepository.js';
import { createPortfolioQueryUseCases } from '../useCases/GetPortfolioDataUseCase.js';
import { createContactMessagesUseCase } from '../useCases/ContactMessagesUseCase.js';
import { useAppStore } from '../adapters/appStore.js';

/**
 * Composition Root for Public Portfolio Frontend.
 */
export function createCoreContainer() {
  const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const httpClient = createHttpClient({
    baseURL,
    getLang: () => useAppStore.getState().lang,
  });

  const portfolioRepository = new ApiPortfolioService(httpClient);
  const messageGateway = new ApiMessageService(httpClient);
  const fallbackRepository = new FallbackPortfolioRepository();

  const useCases = {
    portfolioQueries: createPortfolioQueryUseCases({
      portfolioRepository,
      fallbackRepository,
    }),
    contactMessages: createContactMessagesUseCase({ messageGateway }),
  };

  return { useCases };
}

export const coreContainer = createCoreContainer();
export default coreContainer;
