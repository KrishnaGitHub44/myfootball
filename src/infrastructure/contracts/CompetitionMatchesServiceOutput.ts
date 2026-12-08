import { ServiceMatchDto } from '../models/ServiceMatchDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface CompetitionMatchesServiceOutput extends ServiceListEnvelope<ServiceMatchDto> {
    matches: ServiceMatchDto[];
}