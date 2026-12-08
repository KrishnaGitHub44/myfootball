import { ServiceTeamSummaryDto } from './ServiceTeamSummaryDto';

export interface ServiceSeasonDto {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday?: number;
    winner?: ServiceTeamSummaryDto;
    stages?: string[];
}