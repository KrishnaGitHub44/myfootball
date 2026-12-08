export interface TeamMatchesServiceInput {
    teamId: number;
    dateFrom?: string;
    dateTo?: string;
    season?: string;
    competitions?: string;
    status?: string;
    venue?: string;
    limit?: string;
}