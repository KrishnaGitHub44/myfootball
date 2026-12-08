export interface StandingEntry {
    team: { name: string; crest?: string};
}

export interface Standing {
    type: string;
    table: StandingEntry[];
}