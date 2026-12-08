import { ServiceMatchDto } from '../models/ServiceMatchDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface TeamMatchesServiceOutput extends ServiceListEnvelope<ServiceMatchDto> {
    matches: ServiceMatchDto[];
}