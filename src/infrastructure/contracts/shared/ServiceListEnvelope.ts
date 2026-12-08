import { ServiceResultSetDto } from './ServiceResultSetDto';

export interface ServiceListEnvelope<TItem> {
    count?: number;
    filters?: Record<string, string | number | boolean | null>;
    resultSet?: ServiceResultSetDto;
    items?: TItem[];
}