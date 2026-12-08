import { createHmac, randomBytes, timingSafeEqual } from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import config from '../config';
import { AuthRepository } from '../domain/auth.repository';
import { AuthUser } from '../domain/models/AuthUser';

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export class GoogleOAuthSessionRepository implements AuthRepository {
    createState(): string {
        return randomBytes(32).toString('hex');
    }

    createLoginUrl(state: string): string {
        return this.createOAuthClient().generateAuthUrl({
            access_type: 'online',
            prompt: 'select_account',
            scope: ['openid', 'email', 'profile'],
            state,
        });
    }

    async exchangeAuthorizationCode(code: string): Promise<AuthUser> {
        const oauth = this.createOAuthClient();
        const { tokens } = await oauth.getToken(code);
        if (!tokens.id_token) throw new Error('Google did not return an identity token');

        const ticket = await oauth.verifyIdToken({
            idToken: tokens.id_token,
            audience: config.googleClientId,
        });
        const profile = ticket.getPayload();
        if (!profile?.sub || !profile.email || !profile.email_verified || !profile.name) {
            throw new Error('Google account is missing verified profile information');
        }

        return {
            id: profile.sub,
            email: profile.email,
            name: profile.name,
            picture: profile.picture,
        };
    }

    createSession(user: AuthUser): string {
        if (!config.sessionSecret) throw new Error('Session signing is not configured');

        const payload = this.encode(JSON.stringify({
            sub: user.id,
            email: user.email,
            name: user.name,
            picture: user.picture,
            exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
        }));
        const signature = createHmac('sha256', config.sessionSecret).update(payload).digest();
        return `${payload}.${this.encode(signature)}`;
    }

    readSession(value: string | undefined): AuthUser | undefined {
        if (!value || !config.sessionSecret) return undefined;

        const separator = value.lastIndexOf('.');
        if (separator < 1) return undefined;

        const payload = value.slice(0, separator);
        const suppliedSignature = this.decode(value.slice(separator + 1));
        const expectedSignature = createHmac('sha256', config.sessionSecret).update(payload).digest();
        if (suppliedSignature.length !== expectedSignature.length ||
            !timingSafeEqual(suppliedSignature, expectedSignature)) return undefined;

        try {
            const session = JSON.parse(this.decode(payload).toString('utf8')) as {
                sub: string;
                email: string;
                name: string;
                picture?: string;
                exp: number;
            };
            if (!session.sub || !session.email || !session.name || session.exp <= Math.floor(Date.now() / 1000)) {
                return undefined;
            }
            return { id: session.sub, email: session.email, name: session.name, picture: session.picture };
        } catch {
            return undefined;
        }
    }

    statesMatch(savedState: string | undefined, returnedState: string | undefined): boolean {
        if (!savedState || savedState.length !== (returnedState || '').length) return false;
        return timingSafeEqual(Buffer.from(savedState), Buffer.from(returnedState || ''));
    }

    private createOAuthClient(): OAuth2Client {
        return new OAuth2Client(
            config.googleClientId,
            config.googleClientSecret,
            `${config.backendOrigin.replace(/\/$/, '')}/api/auth/google/callback`,
        );
    }

    private encode(value: string | Buffer): string {
        return Buffer.from(value).toString('base64')
            .replace(/=/g, '')
            .replace(/\+/g, '-')
            .replace(/\//g, '_');
    }

    private decode(value: string): Buffer {
        return Buffer.from(value.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
    }
}
