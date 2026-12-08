export interface GetStandingsInput {
    competitionId: string;
    filters?: {
        season?: number;
        matchday?: number;
        date?: string;
    };
}