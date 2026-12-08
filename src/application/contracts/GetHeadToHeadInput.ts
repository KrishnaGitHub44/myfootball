export interface GetHeadToHeadInput {
    matchId: number;
    filters?: {
        limit?: number;
        dateFrom?: string;
        dateTo?: string;
        competitions?: string;
    };
}