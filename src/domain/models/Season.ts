export interface Season {
    id: number;
    startDate: string;
    endDate: string;
    winner?: { name: string; crest?: string};
}