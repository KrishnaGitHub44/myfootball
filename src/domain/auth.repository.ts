import { AuthUser } from './models/AuthUser';

export interface AuthRepository {
    createLoginUrl(state: string): string;
    exchangeAuthorizationCode(code: string): Promise<AuthUser>;
    createSession(user: AuthUser): string;
    readSession(value: string | undefined): AuthUser | undefined;
    createState(): string;
    statesMatch(savedState: string | undefined, returnedState: string | undefined): boolean;
}
