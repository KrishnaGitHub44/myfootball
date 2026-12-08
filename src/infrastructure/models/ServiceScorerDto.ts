import { ServicePersonSummaryDto } from '../contracts/shared/ServicePersonSummaryDto';
import { ServiceTeamSummaryDto } from '../contracts/shared/ServiceTeamSummaryDto';

export interface ServiceScorerDto {
    player: ServicePersonSummaryDto;
    team: ServiceTeamSummaryDto;
    goals: number;
    assists?: number;
    penalties?: number;
}