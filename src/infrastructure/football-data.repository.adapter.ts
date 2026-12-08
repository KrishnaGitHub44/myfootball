import { ExternalServiceError } from '../application/football-data-errors';
import { FootballDataRepository } from '../domain/football-data.repository';
import { Area } from '../domain/models/Area';
import { Competition } from '../domain/models/Competition';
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
} from '../domain/models/FootballDataFilters';
import { Match } from '../domain/models/Match';
import { Person } from '../domain/models/Person';
import { ResourceCollection } from '../domain/models/ResourceCollection';
import { ScorersResult } from '../domain/models/ScorersResult';
import { StandingsResult } from '../domain/models/StandingsResult';
import { Team, TeamSummary } from '../domain/models/Team';
import { FootballDataApiClient } from './football-data-api-client';
import { AreaDetailServiceInput } from './contracts/AreaDetailServiceInput';
import { AreasListServiceInput } from './contracts/AreasListServiceInput';
import { CompetitionDetailServiceInput } from './contracts/CompetitionDetailServiceInput';
import { CompetitionMatchesServiceInput } from './contracts/CompetitionMatchesServiceInput';
import { CompetitionTeamsServiceInput } from './contracts/CompetitionTeamsServiceInput';
import { CompetitionsListServiceInput } from './contracts/CompetitionsListServiceInput';
import { HeadToHeadServiceInput } from './contracts/HeadToHeadServiceInput';
import { MatchDetailServiceInput } from './contracts/MatchDetailServiceInput';
import { MatchesListServiceInput } from './contracts/MatchesListServiceInput';
import { PersonDetailServiceInput } from './contracts/PersonDetailServiceInput';
import { PersonMatchesServiceInput } from './contracts/PersonMatchesServiceInput';
import { ScorersServiceInput } from './contracts/ScorersServiceInput';
import { StandingsServiceInput } from './contracts/StandingsServiceInput';
import { TeamDetailServiceInput } from './contracts/TeamDetailServiceInput';
import { TeamMatchesServiceInput } from './contracts/TeamMatchesServiceInput';
import { TeamsListServiceInput } from './contracts/TeamsListServiceInput';
import { mapAreaDetail } from './mappers/AreaDetailMapper';
import { mapAreasList } from './mappers/AreasListMapper';
import { mapCompetitionDetail } from './mappers/CompetitionDetailMapper';
import { mapCompetitionMatches } from './mappers/CompetitionMatchesMapper';
import { mapCompetitionTeams } from './mappers/CompetitionTeamsMapper';
import { mapCompetitionsList } from './mappers/CompetitionsListMapper';
import { mapHeadToHead } from './mappers/HeadToHeadMapper';
import { mapMatchDetail } from './mappers/MatchDetailMapper';
import { mapMatchesList } from './mappers/MatchesListMapper';
import { mapPersonDetailResponse } from './mappers/PersonDetailMapper';
import { mapPersonMatches } from './mappers/PersonMatchesMapper';
import { mapScorers } from './mappers/ScorersMapper';
import { mapStandings } from './mappers/StandingsMapper';
import { mapTeamDetail } from './mappers/TeamDetailMapper';
import { mapTeamMatches } from './mappers/TeamMatchesMapper';
import { mapTeamsList } from './mappers/TeamsListMapper';

const toServiceQuery = (input: object, pathParameters: readonly string[] = []): Record<string, string> => {
    const query: Record<string, string> = {};
    const pathKeys = new Set(pathParameters);
    Object.entries(input).forEach(([key, value]) => {
        if (value !== undefined && !pathKeys.has(key)) query[key] = String(value);
    });
    return query;
};

export class FootballDataRepositoryAdapter implements FootballDataRepository {
    constructor(private readonly apiClient: FootballDataApiClient) {}

    private async getMappedResponse<TServiceOutput, TDomainOutput>(
        resourcePath: string,
        serviceInput: object,
        pathParameters: readonly string[],
        mapper: (response: TServiceOutput) => TDomainOutput,
    ): Promise<TDomainOutput> {
        const response = await this.apiClient.get<TServiceOutput>(resourcePath, toServiceQuery(serviceInput, pathParameters));
        try {
            return mapper(response);
        } catch (cause) {
            throw new ExternalServiceError(resourcePath, undefined, cause instanceof Error ? cause.message : 'Response mapping failed');
        }
    }

    async getAreas(): Promise<ResourceCollection<Area>> {
        return this.getMappedResponse('/areas', {} as AreasListServiceInput, [], mapAreasList);
    }

    async getArea(areaId: number): Promise<Area> {
        const input: AreaDetailServiceInput = { areaId };
        return this.getMappedResponse(`/areas/${areaId}`, input, ['areaId'], mapAreaDetail);
    }

    async getCompetitions(filters?: CompetitionListFilters): Promise<ResourceCollection<Competition>> {
        const input: CompetitionsListServiceInput = { areas: filters?.areas };
        return this.getMappedResponse('/competitions', input, [], mapCompetitionsList);
    }

    async getCompetition(competitionId: string): Promise<Competition> {
        const input: CompetitionDetailServiceInput = { competitionId };
        return this.getMappedResponse(`/competitions/${encodeURIComponent(competitionId)}`, input, ['competitionId'], mapCompetitionDetail);
    }

    async getStandings(competitionId: string, filters?: StandingsFilters): Promise<StandingsResult> {
        const input: StandingsServiceInput = { competitionId, season: filters?.season?.toString(), matchday: filters?.matchday?.toString(), date: filters?.date };
        return this.getMappedResponse(`/competitions/${encodeURIComponent(competitionId)}/standings`, input, ['competitionId'], mapStandings);
    }

    async getCompetitionMatches(competitionId: string, filters?: CompetitionMatchFilters): Promise<ResourceCollection<Match>> {
        const input: CompetitionMatchesServiceInput = { competitionId, ...filters, season: filters?.season?.toString(), matchday: filters?.matchday?.toString() };
        return this.getMappedResponse(`/competitions/${encodeURIComponent(competitionId)}/matches`, input, ['competitionId'], mapCompetitionMatches);
    }

    async getCompetitionTeams(competitionId: string, filters?: CompetitionTeamFilters): Promise<ResourceCollection<TeamSummary>> {
        const input: CompetitionTeamsServiceInput = { competitionId, season: filters?.season?.toString() };
        return this.getMappedResponse(`/competitions/${encodeURIComponent(competitionId)}/teams`, input, ['competitionId'], mapCompetitionTeams);
    }

    async getScorers(competitionId: string, filters?: ScorerFilters): Promise<ScorersResult> {
        const input: ScorersServiceInput = { competitionId, season: filters?.season?.toString(), matchday: filters?.matchday?.toString(), limit: filters?.limit?.toString() };
        return this.getMappedResponse(`/competitions/${encodeURIComponent(competitionId)}/scorers`, input, ['competitionId'], mapScorers);
    }

    async getTeams(filters?: TeamListFilters): Promise<ResourceCollection<TeamSummary>> {
        const input: TeamsListServiceInput = { limit: filters?.limit?.toString(), offset: filters?.offset?.toString() };
        return this.getMappedResponse('/teams', input, [], mapTeamsList);
    }

    async getTeam(teamId: number): Promise<Team> {
        const input: TeamDetailServiceInput = { teamId };
        return this.getMappedResponse(`/teams/${teamId}`, input, ['teamId'], mapTeamDetail);
    }

    async getTeamMatches(teamId: number, filters?: TeamMatchFilters): Promise<ResourceCollection<Match>> {
        const input: TeamMatchesServiceInput = { teamId, ...filters, season: filters?.season?.toString(), limit: filters?.limit?.toString() };
        return this.getMappedResponse(`/teams/${teamId}/matches`, input, ['teamId'], mapTeamMatches);
    }

    async getPerson(personId: number): Promise<Person> {
        const input: PersonDetailServiceInput = { personId };
        return this.getMappedResponse(`/persons/${personId}`, input, ['personId'], mapPersonDetailResponse);
    }

    async getPersonMatches(personId: number, filters?: PersonMatchFilters): Promise<ResourceCollection<Match>> {
        const input: PersonMatchesServiceInput = { personId, ...filters, limit: filters?.limit?.toString(), offset: filters?.offset?.toString(), e: filters?.event };
        return this.getMappedResponse(`/persons/${personId}/matches`, input, ['personId'], mapPersonMatches);
    }

    async getMatches(filters?: MatchListFilters): Promise<ResourceCollection<Match>> {
        const input: MatchesListServiceInput = { ...filters };
        return this.getMappedResponse('/matches', input, [], mapMatchesList);
    }

    async getMatch(matchId: number): Promise<Match> {
        const input: MatchDetailServiceInput = { matchId };
        return this.getMappedResponse(`/matches/${matchId}`, input, ['matchId'], mapMatchDetail);
    }

    async getHeadToHead(matchId: number, filters?: HeadToHeadFilters): Promise<ResourceCollection<Match>> {
        const input: HeadToHeadServiceInput = { matchId, ...filters, limit: filters?.limit?.toString() };
        return this.getMappedResponse(`/matches/${matchId}/head2head`, input, ['matchId'], mapHeadToHead);
    }
}
