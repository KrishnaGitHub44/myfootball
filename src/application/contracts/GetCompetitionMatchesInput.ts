export interface GetCompetitionMatchesInput {
    competitionId: string;
    filters?: {
        season?: number;
        matchday?: number;
        status?: string;
        dateFrom?: string;
        dateTo?: string;
        stage?: string;
        group?: string;
    };
}