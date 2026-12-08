export interface PersonMatchesServiceInput {
    personId: number;
    dateFrom?: string;
    dateTo?: string;
    status?: string;
    competitions?: string;
    limit?: string;
    offset?: string;
    lineup?: string;
    e?: string;
}