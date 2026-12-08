import { ServiceTeamSummaryDto } from './shared/ServiceTeamSummaryDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface CompetitionTeamsServiceOutput extends ServiceListEnvelope<ServiceTeamSummaryDto> {
    teams: ServiceTeamSummaryDto[];
}