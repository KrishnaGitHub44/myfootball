export interface GetPersonMatchesInput {
    personId: number;
    filters?: {
        dateFrom?: string;
        dateTo?: string;
        status?: string;
        competitions?: string;
        limit?: number;
        offset?: number;
        lineup?: 'STARTING' | 'BENCH';
        e?: 'GOAL' | 'ASSIST' | 'SUB_IN' | 'SUB_OUT';
    };
}