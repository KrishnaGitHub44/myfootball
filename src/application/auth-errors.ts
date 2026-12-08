export abstract class AuthApplicationError extends Error {
    protected constructor(
        message: string,
        readonly code: string,
        readonly statusCode: number,
    ) {
        super(message);
    }
}

export class AuthNotConfiguredError extends AuthApplicationError {
    constructor() {
        super('Sign-in is not configured', 'AUTH_NOT_CONFIGURED', 503);
    }
}

export class InvalidOAuthStateError extends AuthApplicationError {
    constructor() {
        super('Sign-in could not be verfied', 'INVALID_OAUTH_STATE', 400);
    }
}

export class NotSignedInError extends AuthApplicationError {
    constructor() {
        super('Sign in to view your account', 'NOT_SIGNED_IN', 401);
    }
}
