export abstract class ApplicationError extends Error {
    protected constructor(
        message: string,
        readonly code: string,
        readonly statusCode: number,
    ) {
        super(message);
    }
}

export class ConfigurationError extends ApplicationError {
    constructor() {
        super('Football data ApI is not configured', 'FOOTBALL_DATA_NOT_CONFIGURED', 503);
    }
}

export class ExternalServiceError extends ApplicationError {
    constructor(
        readonly resourcePath: string,
        readonly providerStatus?: number,
        readonly providerDetail?: string,
    ) {
        super('Football data provider request failed', 'FOOTBALL_DATA_PROVIDER_ERROR', 502);
        this.name = 'ExternalServiceError';
    }
}