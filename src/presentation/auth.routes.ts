import express from 'express';
import config from '../config';
import { AuthNotConfiguredError, InvalidOAuthStateError, NotSignedInError } from '../application/auth-errors';
import { AuthService } from '../application/auth.service';
import { CurrentAccountApiOutput } from './contracts/AuthApiOutputs';

const SESSION_COOKIE = 'games_session';
const STATE_COOKIE = 'games_oauth_state';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const OAUTH_STATE_MAX_AGE_SECONDS = 600;

const cookieOptions = (maxAge: number) => ({
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAge * 1000,
});

const cookieValue = (req: express.Request, name: string): string | undefined => {
    const cookie = req.headers.cookie?.split(';').map((part) => part.trim())
        .find((part) => part.startsWith(`${name}=`));
    return cookie?.slice(name.length + 1);
};

export const createAuthRoutes = (authService: AuthService): express.Router => {
    const router = express.Router();

    router.get('/google', (req, res, next) => {
        try {
            const login = authService.startLogin({
                configured: Boolean(config.googleClientId && config.googleClientSecret && config.sessionSecret),
            });
            res.cookie(STATE_COOKIE, login.state, cookieOptions(OAUTH_STATE_MAX_AGE_SECONDS));
            res.redirect(login.url);
        } catch (error) {
            next(error);
        }
    });

    router.get('/google/callback', async (req, res, next) => {
        try {
            const savedState = cookieValue(req, STATE_COOKIE);
            const returnedState = typeof req.query.state === 'string' ? req.query.state : undefined;
            res.clearCookie(STATE_COOKIE, cookieOptions(0));

            const result = await authService.completeLogin(
                { configured: Boolean(config.googleClientId && config.googleClientSecret && config.sessionSecret) },
                savedState,
                returnedState,
                typeof req.query.code === 'string' ? req.query.code : undefined,
                typeof req.query.error === 'string' ? req.query.error : undefined,
            );

            if (result.cancelled) {
                res.redirect(`${config.frontendOrigin}/?auth=cancelled`);
                return;
            }

            res.cookie(SESSION_COOKIE, result.session, cookieOptions(SESSION_MAX_AGE_SECONDS));
            res.redirect(`${config.frontendOrigin}/?auth=success`);
        } catch (error) {
            if (error instanceof InvalidOAuthStateError) {
                res.status(error.statusCode).send(error.message);
                return;
            }
            next(error);
        }
    });

    router.get('/me', (req, res, next) => {
        try {
            const user = authService.getCurrentUser(cookieValue(req, SESSION_COOKIE));
            const account: CurrentAccountApiOutput = {
                user,
                membership: { plan: 'free', status: 'active', label: 'Free member' },
            };
            res.json(account);
        } catch (error) {
            next(error);
        }
    });

    router.post('/logout', (_req, res) => {
        res.clearCookie(SESSION_COOKIE, cookieOptions(0));
        res.sendStatus(204);
    });

    return router;
};

export { AuthNotConfiguredError };