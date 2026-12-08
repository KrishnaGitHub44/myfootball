export interface GetMatchesInput {
    filters?: {
        competitions?: string;
        ids?: string;
        date?: string;
        dateFrom?: string;
        dateTo?: string;
        status?: string;
    };
}