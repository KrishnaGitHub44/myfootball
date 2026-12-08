import { ServicePersonSummaryDto } from '../contracts/shared/ServicePersonSummaryDto';
import { ServiceTeamDetailDto } from './ServiceTeamDetailDto';

export interface ServicePersonDetailDto extends ServicePersonSummaryDto {
    currentTeam?: ServiceTeamDetailDto;
}