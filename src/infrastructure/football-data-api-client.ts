import axios from 'axios';
import config from '../config';
import { ConfigurationError, ExternalServiceError } from '../application/football-data-errors';

export class FootballDataApiClient {
    async get<TResponse>(resourcePath: string, filters: Record<string, string>): Promise<TResponse> {
        if (!config.apiKey) {
            throw new ConfigurationError();
        }

        try {
            const response = await axios.get<TResponse>(`${config.apiBaseUrl}${resourcePath}`, {
                headers: { 'X-Auth-Token': config.apiKey },
                params: filters,
                timeout: config.apiTimeoutMs,
            });
            return response.data;
        } catch (cause) {
            if (axios.isAxiosError(cause)) {
                const providerStatus = cause.response?.status;
                const responseData = cause.response?.data;
                const providerDetail = typeof responseData === 'string'
                    ? responseData
                    : typeof responseData?.message === 'string'
                        ? responseData.message
                        : cause.message;

                throw new ExternalServiceError(resourcePath, providerStatus, providerDetail);
            }

            throw new ExternalServiceError(resourcePath);
        }
    }
}