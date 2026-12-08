export interface GetTeamMatchesInput {
    teamId: number;
    filters?: {
        dateFrom?: string;
        dateTo?: string;
        season?: number;
        competitions?: string;
        status?: string;
        venue?: 'HOME' | 'AWAY';
        limit?: number;
    };
}