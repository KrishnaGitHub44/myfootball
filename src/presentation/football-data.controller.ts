import { RequestHandler } from 'express';
import { z } from 'zod';
import { GetFootballData } from '../application/get-football-data';
import { ApiErrorOutput } from './contracts/ApiFootballDataOutputs';
import {
    AreasApiInputSchema,
    AreaApiInputSchema,
    CompetitionsApiInputSchema,
    CompetitionApiInputSchema,
    StandingsApiInputSchema,
    CompetitionMatchesApiInputSchema,
    CompetitionTeamsApiInputSchema,
    ScorersApiInputSchema,
    TeamsApiInputSchema,
    TeamApiInputSchema,
    TeamMatchesApiInputSchema,
    PersonApiInputSchema,
    PersonMatchesApiInputSchema,
    MatchesApiInputSchema,
    MatchApiInputSchema,
    HeadToHeadApiInputSchema,
} from './contracts/ApiFootballDataContracts';
import {
    toApiArea,
    toApiCollection,
    toApiCompetition,
    toApiMatch,
    toApiPerson,
    toApiScorersResult,
    toApiStandingsResult,
    toApiTeam,
    toApiTeamSummary,
} from './domain-to-api.mapper';

const endpoint = <TInput, TDomainOutput, TApiOutput>(
    schema: z.ZodType<TInput, z.ZodTypeDef, any>,
    execute: (input: TInput) => Promise<TDomainOutput>,
    serialize: (output: TDomainOutput) => TApiOutput,
): RequestHandler => async (request, response, next) => {
    const parsed = schema.safeParse({ params: request.params, query: request.query });

    if (!parsed.success) {
        const errorOutput: ApiErrorOutput = {
            code: 'INVALID_REQUEST',
            message: 'Requests params are not valid',
            details: parsed.error.issues.map(({ path, message }) => ({ path: path.join('.'), message })),
        };
        response.status(400).json(errorOutput);
        return;
    }

    try {
        const domainOutput = await execute(parsed.data);
        response.json(serialize(domainOutput));
    } catch (error) {
        next(error);
    }
};

export const createFootballDataController = (getFootballData: GetFootballData) => ({

    getAreas: endpoint(AreasApiInputSchema, () => getFootballData.getAreas(), (result) => toApiCollection(result, toApiArea)),

    getArea: endpoint(AreaApiInputSchema, (input) => getFootballData.getArea(input.params.id), toApiArea),

    getCompetitions: endpoint(CompetitionsApiInputSchema, (input) => getFootballData.getCompetitions(input.query), (result) => toApiCollection(result, toApiCompetition)),

    getCompetition: endpoint(CompetitionApiInputSchema, (input) => getFootballData.getCompetition(input.params.id), toApiCompetition),

    getStandings: endpoint(StandingsApiInputSchema, (input) => getFootballData.getStandings(input.params.id, input.query), toApiStandingsResult),

    getCompetitionMatches: endpoint(CompetitionMatchesApiInputSchema, (input) => getFootballData.getCompetitionMatches(input.params.id, input.query), (result) => toApiCollection(result, toApiMatch)),

    getCompetitionTeams: endpoint(CompetitionTeamsApiInputSchema, (input) => getFootballData.getCompetitionTeams(input.params.id, input.query), (result) => toApiCollection(result, toApiTeamSummary)),

    getScorers: endpoint(ScorersApiInputSchema, (input) => getFootballData.getScorers(input.params.id, input.query), toApiScorersResult),

    getTeams: endpoint(TeamsApiInputSchema, (input) => getFootballData.getTeams(input.query), (result) => toApiCollection(result, toApiTeamSummary)),

    getTeam: endpoint(TeamApiInputSchema, (input) => getFootballData.getTeam(input.params.id), toApiTeam),

    getTeamMatches: endpoint(TeamMatchesApiInputSchema, (input) => getFootballData.getTeamMatches(input.params.id, input.query), (result) => toApiCollection(result, toApiMatch)),

    getPerson: endpoint(PersonApiInputSchema, (input) => getFootballData.getPerson(input.params.id), toApiPerson),

    getPersonMatches: endpoint(PersonMatchesApiInputSchema, (input) => getFootballData.getPersonMatches(input.params.id, { ...input.query, event: input.query.e }), (result) => toApiCollection(result, toApiMatch)),

    getMatches: endpoint(MatchesApiInputSchema, (input) => getFootballData.getMatches(input.query), (result) => toApiCollection(result, toApiMatch)),

    getMatch: endpoint(MatchApiInputSchema, (input) => getFootballData.getMatch(input.params.id), toApiMatch),

    getHeadToHead: endpoint(HeadToHeadApiInputSchema, (input) => getFootballData.getHeadToHead(input.params.id, input.query), (result) => toApiCollection(result, toApiMatch)),
});
