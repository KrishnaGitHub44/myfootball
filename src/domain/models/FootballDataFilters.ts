export interface CompetitionListFilters {
    areas?: string;
}

export interface StandingsFilters {
    season?: number;
    matchday?: number;
    date?: string;
}

export interface CompetitionMatchFilters {
    season?: number;
    matchday?: number;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    stage?: string;
    group?: string;
}

export interface CompetitionTeamFilters {
    season?: number;
}

export interface ScorerFilters {
    season?: number;
    matchday?: number;
    limit?: number;
}

export interface TeamListFilters {
    limit?: number;
    offset?: number;
}

export interface TeamMatchFilters {
    dateFrom?: string;
    dateTo?: string;
    season?: number;
    competitions?: string;
    status?: string;
    venue?: 'HOME' | 'AWAY';
    limit?: number;
}

export interface PersonMatchFilters {
    dateFrom?: string;
    dateTo?: string;
    status?: string;
    competitions?: string;
    limit?: number;
    offset?: number;
    lineup?: 'STARTING' | 'BENCH';
    event?: 'GOAL' | 'ASSIST' | 'SUB_IN' | 'SUB_OUT';
}

export interface MatchListFilters {
    competitions?: string;
    ids?: string;
    date?: string;
    dateFrom?: string;
    dateTo?: string;
    status?: string;
}

export interface HeadToHeadFilters {
    limit?: number;
    dateFrom?: string;
    dateTo?: string;
    competitions?: string;
}
