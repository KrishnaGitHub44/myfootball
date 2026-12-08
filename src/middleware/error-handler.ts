import { ErrorRequestHandler } from 'express';
import { ApplicationError, ExternalServiceError } from '../application/football-data-errors';
import { AuthApplicationError } from '../application/auth-errors';
// import config from '../config';

const errorHandler: ErrorRequestHandler = (error, request, response, _next) => {
    
    const errorName = error instanceof Error ? error.name : 'UnknownError';
    const applicationError = error instanceof ApplicationError ? error : undefined;
    const authError = error instanceof AuthApplicationError ? error : undefined;

    console.error('Request failed', {
        method: request.method,
        path: request.path,
        errorName,
        errorCode: applicationError?.code ?? authError?.code,
        providerStatus: error instanceof ExternalServiceError ? error.providerStatus : undefined,
        providerDetail: error instanceof ExternalServiceError ? error.providerDetail : undefined,
    });

    if (error instanceof ExternalServiceError) {
        response.status(error.statusCode).json({
            code: error.code,
            message: error.message,
            providerStatus: error.providerStatus,
            providerDetail: error.providerDetail,
        });
        return;
    }

    if (applicationError || authError) {
        const handledError = applicationError ?? authError!;
        response.status(handledError.statusCode).json({
            code: handledError.code,
            message: handledError.message,
        });
        return;
    }

    response.status(500).json({
        code: 'ERROR',
        message: error instanceof Error
            ? error.message
            : 'An unexpected error occurred',
    });
};

export default errorHandler;