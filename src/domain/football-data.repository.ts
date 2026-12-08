import { Area } from './models/Area';
import {
    CompetitionListFilters,
    CompetitionMatchFilters,
    CompetitionTeamFilters,
    HeadToHeadFilters,
    MatchListFilters,
    PersonMatchFilters,
    ScorerFilters,
    StandingsFilters,
    TeamListFilters,
    TeamMatchFilters,
} from './models/FootballDataFilters';
import { Competition } from './models/Competition';
import { Match } from './models/Match';
import { Person } from './models/Person';
import { ResourceCollection } from './models/ResourceCollection';
import { ScorersResult } from './models/ScorersResult';
import { StandingsResult } from './models/StandingsResult';
import { Team, TeamSummary } from './models/Team';

export interface FootballDataRepository {
    getAreas(): Promise<ResourceCollection<Area>>;
    getArea(areaId: number): Promise<Area>;
    getCompetitions(filters?: CompetitionListFilters): Promise<ResourceCollection<Competition>>;
    getCompetition(competitionId: string): Promise<Competition>;
    getStandings(competitionId: string, filters?: StandingsFilters): Promise<StandingsResult>;
    getCompetitionMatches(competitionId: string, filters?: CompetitionMatchFilters): Promise<ResourceCollection<Match>>;
    getCompetitionTeams(competitionId: string, filters?: CompetitionTeamFilters): Promise<ResourceCollection<TeamSummary>>;
    getScorers(competitionId: string, filters?: ScorerFilters): Promise<ScorersResult>;
    getTeams(filters?: TeamListFilters): Promise<ResourceCollection<TeamSummary>>;
    getTeam(teamId: number): Promise<Team>;
    getTeamMatches(teamId: number, filters?: TeamMatchFilters): Promise<ResourceCollection<Match>>;
    getPerson(personId: number): Promise<Person>;
    getPersonMatches(personId: number, filters?: PersonMatchFilters): Promise<ResourceCollection<Match>>;
    getMatches(filters?: MatchListFilters): Promise<ResourceCollection<Match>>;
    getMatch(matchId: number): Promise<Match>;
    getHeadToHead(matchId: number, filters?: HeadToHeadFilters): Promise<ResourceCollection<Match>>;
}
