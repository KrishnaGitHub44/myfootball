export interface GetScorersInput {
    competitionId: string;
    filters?: {
        season?: number;
        matchday?: number;
        limit?: number;
    };
}