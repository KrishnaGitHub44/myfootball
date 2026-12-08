import { ServiceCompetitionDetailDto } from '../models/ServiceCompetitionDetailDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface CompetitionsListServiceOutput extends ServiceListEnvelope<ServiceCompetitionDetailDto> {
    competitions: ServiceCompetitionDetailDto[];
}