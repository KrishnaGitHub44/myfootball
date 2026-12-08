import { ServiceTeamSummaryDto } from './shared/ServiceTeamSummaryDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface TeamsListServiceOutput extends ServiceListEnvelope<ServiceTeamSummaryDto> {
    teams: ServiceTeamSummaryDto[];
}