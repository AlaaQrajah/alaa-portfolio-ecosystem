import { AuthCredentials } from '../entities/AuthCredentials.js';
import { Result } from '../entities/Result.js';

export function createAuthenticateAdminUseCase({ authService }) {
  return async function authenticateAdmin(rawCredentials) {
    try {
      const credentials = new AuthCredentials(rawCredentials);
      const session = await authService.login({
        email: credentials.email,
        password: credentials.password,
      });
      if (!session?.token) {
        return Result.fail('Authentication token missing in server response');
      }
      return Result.ok(session);
    } catch (error) {
      return Result.fail(error);
    }
  };
}
