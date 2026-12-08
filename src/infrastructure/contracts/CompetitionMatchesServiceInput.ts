export interface CompetitionMatchesServiceInput {
    competitionId: string;
    season?: string;
    matchday?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    stage?: string;
    group?: string;
}