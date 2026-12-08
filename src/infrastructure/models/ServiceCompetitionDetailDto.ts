import { ServiceAreaDto } from '../contracts/shared/ServiceAreaDto';
import { ServiceCompetitionSummaryDto } from '../contracts/shared/ServiceCompetitionSummaryDto';
import { ServiceSeasonDto } from '../contracts/shared/ServiceSeasonDto';

export interface ServiceCompetitionDetailDto extends ServiceCompetitionSummaryDto {
    area?: ServiceAreaDto;
    currentSeason?: ServiceSeasonDto;
    seasons?: ServiceSeasonDto[];
    lastUpdated?: string;
}