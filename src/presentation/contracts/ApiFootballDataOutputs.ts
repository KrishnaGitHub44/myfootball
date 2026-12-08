export interface ApiTeamSummaryOutput {
    id: number;
    name: string;
    shortName?: string | null;
    tla?: string | null;
    crest?: string | null;
}

export interface ApiAreaOutput {
    id: number;
    name: string;
}

export interface ApiCompetitionSummaryOutput {
    id: number;
    name: string;
    code?: string | null;
    type?: string;
    emblem?: string | null;
}

export interface ApiSeasonOutput {
    id: number;
    startDate: string;
    endDate: string;
    winner?: { name: string; crest?: string | null } | null;
}

export interface ApiCompetitionOutput extends ApiCompetitionSummaryOutput {
    area?: ApiAreaOutput;
    currentSeason?: ApiSeasonOutput | null;
    seasons?: ApiSeasonOutput[];
}

export type ApiTeamOutput = ApiTeamSummaryOutput;

export interface ApiPersonOutput {
    id: number;
    name: string;
    position?: string | null;
}

export interface ApiMatchOutput {
    id: number;
    utcDate: string;
    status: string;
    matchday?: number | null;
    homeTeam: ApiTeamSummaryOutput;
    awayTeam: ApiTeamSummaryOutput;
    score?: {
        fullTime?: { home?: number | null; away?: number | null };
    };
}

export interface ApiCollectionOutput<TItem> {
    items: TItem[];
}

export interface ApiStandingOutput {
    type: string;
    table: Array<{
        team: { name: string; crest?: string | null };
    }>;
}

export interface ApiScorerOutput {
    player: ApiPersonOutput;
    team: { name: string };
    goals: number;
    assists?: number | null;
    penalties?: number | null;
}

export interface ApiStandingsOutput {
    standings: ApiStandingOutput[];
}

export interface ApiScorersOutput {
    scorers: ApiScorerOutput[];
}

export interface ApiErrorOutput {
    code: string;
    message: string;
    details?: Array<{ path: string; message: string }>;
}

export type AreasApiOutput = ApiCollectionOutput<ApiAreaOutput>;
export type AreaApiOutput = ApiAreaOutput;

export type CompetitionsApiOutput = ApiCollectionOutput<ApiCompetitionOutput>;
export type CompetitionApiOutput = ApiCompetitionOutput;

export type StandingsApiOutput = ApiStandingsOutput;

export type CompetitionMatchesApiOutput = ApiCollectionOutput<ApiMatchOutput>;
export type CompetitionTeamsApiOutput = ApiCollectionOutput<ApiTeamSummaryOutput>;


export type ScorersApiOutput = ApiScorersOutput;

export type TeamsApiOutput = ApiCollectionOutput<ApiTeamSummaryOutput>;
export type TeamApiOutput = ApiTeamOutput;
export type TeamMatchesApiOutput = ApiCollectionOutput<ApiMatchOutput>;

export type PersonApiOutput = ApiPersonOutput;
export type PersonMatchesApiOutput = ApiCollectionOutput<ApiMatchOutput>;

export type MatchesApiOutput = ApiCollectionOutput<ApiMatchOutput>;
export type MatchApiOutput = ApiMatchOutput;


export type HeadToHeadApiOutput = ApiCollectionOutput<ApiMatchOutput>;
