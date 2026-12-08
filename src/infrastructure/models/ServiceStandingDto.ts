import { ServiceTeamSummaryDto } from '../contracts/shared/ServiceTeamSummaryDto';

export interface ServiceStandingDto {
    stage: string;
    type: string;
    group?: string;
    table: Array<{
        position: number;
        team: ServiceTeamSummaryDto;
        playedGames: number;
        form?: string;
        won: number;
        draw: number;
        lost: number;
        points: number;
        goalsFor: number;
        goalsAgainst: number;
        goalDifference: number;
    }>;
}