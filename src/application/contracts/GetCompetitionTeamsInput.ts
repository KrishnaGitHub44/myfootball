export interface GetCompetitionTeamsInput {
    competitionId: string;
    filters?: {
        season?: number;
    };
}