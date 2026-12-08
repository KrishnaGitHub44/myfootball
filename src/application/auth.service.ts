import { AuthRepository } from '../domain/auth.repository';
import { AuthUser } from '../domain/models/AuthUser';
import { AuthNotConfiguredError, InvalidOAuthStateError, NotSignedInError } from './auth-errors';

export interface AuthConfiguration {
    configured: boolean;
}

export class AuthService {
    constructor(private readonly repository: AuthRepository) {}

    startLogin(configuration: AuthConfiguration): { state: string; url: string } {
        if (!configuration.configured) throw new AuthNotConfiguredError();

        const state = this.repository.createState();
        return { state, url: this.repository.createLoginUrl(state) };
    }

    async completeLogin(
        configuration: AuthConfiguration,
        savedState: string | undefined,
        returnedState: string | undefined,
        authorizationCode: string | undefined,
        authorizationError: string | undefined,
    ): Promise<{ session: string; cancelled: boolean }> {

        if (!configuration.configured) throw new AuthNotConfiguredError();
        if (authorizationError || !authorizationCode) return { session: '', cancelled: true };
        if (!this.repository.statesMatch(savedState, returnedState)) throw new InvalidOAuthStateError();

        const user = await this.repository.exchangeAuthorizationCode(authorizationCode);

        return { session: this.repository.createSession(user), cancelled: false };
    }

    getCurrentUser(sessionValue: string | undefined): AuthUser {

        const user = this.repository.readSession(sessionValue);
        if (!user) throw new NotSignedInError();
        
        return user;
    }
}
