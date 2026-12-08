import { ServiceMatchDto } from '../models/ServiceMatchDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface HeadToHeadServiceOutput extends ServiceListEnvelope<ServiceMatchDto> {
    aggregates?: Record<string, number>;
    matches: ServiceMatchDto[];
}