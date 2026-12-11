import { TeamSummary } from './Team';

export type MatchStatus = string;

export interface Scoreline {
    home?: number;
    away?: number;
}

export interface Match {
    id: number;
    utcDate: string;
    status: MatchStatus;
    matchday?: number;
    homeTeam: TeamSummary;
    awayTeam: TeamSummary;
    score?: {
        fullTime?: Scoreline;
    };
}