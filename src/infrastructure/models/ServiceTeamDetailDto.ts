import { ServiceAreaDto } from '../contracts/shared/ServiceAreaDto';
import { ServiceCompetitionSummaryDto } from '../contracts/shared/ServiceCompetitionSummaryDto';
import { ServiceTeamSummaryDto } from '../contracts/shared/ServiceTeamSummaryDto';
import { ServiceTeamMemberDto } from './ServiceTeamMemberDto';

export interface ServiceTeamDetailDto extends ServiceTeamSummaryDto {
    area?: ServiceAreaDto;
    address?: string;
    website?: string ;
    founded?: number;
    clubColors?: string;
    venue?: string;
    runningCompetitions?: ServiceCompetitionSummaryDto[];
    coach?: ServiceTeamMemberDto;
    squad?: ServiceTeamMemberDto[];
    staff?: ServiceTeamMemberDto[];
    marketValue?: number;
    lastUpdated?: string;
}