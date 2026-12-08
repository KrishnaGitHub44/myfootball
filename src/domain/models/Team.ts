export interface TeamSummary {
    id: number;
    name: string;
    shortName?: string;
    tla?: string;
    crest?: string;
}

export type Team = TeamSummary;