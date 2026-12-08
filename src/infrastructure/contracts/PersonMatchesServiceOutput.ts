import { ServiceMatchDto } from '../models/ServiceMatchDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';
import { ServicePersonSummaryDto } from './shared/ServicePersonSummaryDto';

export interface PersonMatchesServiceOutput extends ServiceListEnvelope<ServiceMatchDto> {
    person: ServicePersonSummaryDto;
    matches: ServiceMatchDto[];
    aggregations?: Record<string, number>;
}