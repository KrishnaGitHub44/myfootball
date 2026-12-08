import { TeamSummary } from './Team';

export type MatchStatus = string;

export interface Scoreline {
    home?: number | null;
    away?: number | null;
}

export interface Match {
    id: number;
    utcDate: string;
    status: MatchStatus;
    matchday?: number | null;
    homeTeam: TeamSummary;
    awayTeam: TeamSummary;
    score?: {
        fullTime?: Scoreline;
    };
}