import { ServiceMatchDto } from '../models/ServiceMatchDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface MatchesListServiceOutput extends ServiceListEnvelope<ServiceMatchDto> {
    matches: ServiceMatchDto[];
}