import { Area } from '../domain/models/Area';
import { Competition, CompetitionSummary } from '../domain/models/Competition';
import { Match } from '../domain/models/Match';
import { Person } from '../domain/models/Person';
import { ResourceCollection } from '../domain/models/ResourceCollection';
import { Scorer } from '../domain/models/Scorer';
import { ScorersResult } from '../domain/models/ScorersResult';
import { Season } from '../domain/models/Season';
import { Standing } from '../domain/models/Standing';
import { StandingsResult } from '../domain/models/StandingsResult';
import { Team, TeamSummary } from '../domain/models/Team';

import {
	ApiAreaOutput,
	ApiCollectionOutput,
	ApiCompetitionOutput,
	ApiCompetitionSummaryOutput,
	ApiMatchOutput,
	ApiPersonOutput,
	ApiScorerOutput,
	ApiScorersOutput,
	ApiSeasonOutput,
	ApiStandingOutput,
	ApiStandingsOutput,
	ApiTeamOutput,
	ApiTeamSummaryOutput,
} from './contracts/ApiFootballDataOutputs';

export const toApiArea = (value: Area): ApiAreaOutput => ({
	id: value.id,
	name: value.name,
});

export const toApiTeamSummary = (value: TeamSummary): ApiTeamSummaryOutput => ({
	id: value.id,
	name: value.name,
	shortName: value.shortName,
	tla: value.tla,
	crest: value.crest,
});

export const toApiCompetitionSummary = (value: CompetitionSummary): ApiCompetitionSummaryOutput => ({
	id: value.id,
	name: value.name,
	code: value.code,
	type: value.type,
	emblem: value.emblem,
});

export const toApiSeason = (value: Season): ApiSeasonOutput => ({
	id: value.id,
	startDate: value.startDate,
	endDate: value.endDate,
	winner: value.winner ? { name: value.winner.name, crest: value.winner.crest } : value.winner,
});

export const toApiCompetition = (value: Competition): ApiCompetitionOutput => ({
	...toApiCompetitionSummary(value),
	area: value.area ? toApiArea(value.area) : undefined,
	currentSeason: value.currentSeason ? toApiSeason(value.currentSeason) : value.currentSeason,
	seasons: value.seasons?.map(toApiSeason),
});

export const toApiTeam = (value: Team): ApiTeamOutput => toApiTeamSummary(value);

export const toApiPerson = (value: Person): ApiPersonOutput => ({
	id: value.id,
	name: value.name,
	position: value.position,
});

export const toApiMatch = (value: Match): ApiMatchOutput => ({
	id: value.id,
	utcDate: value.utcDate,
	status: value.status,
	matchday: value.matchday,
	homeTeam: toApiTeamSummary(value.homeTeam),
	awayTeam: toApiTeamSummary(value.awayTeam),
	score: value.score ? { fullTime: value.score.fullTime } : undefined,
});

export const toApiCollection = <TDomain, TApi>(
	value: ResourceCollection<TDomain>,
	mapItem: (item: TDomain) => TApi,
): ApiCollectionOutput<TApi> => ({
	items: value.items.map(mapItem),
});

export const toApiStanding = (value: Standing): ApiStandingOutput => ({
	type: value.type,
	table: value.table.map((row) => ({ team: { name: row.team.name, crest: row.team.crest } })),
});

export const toApiScorer = (value: Scorer): ApiScorerOutput => ({
	player: toApiPerson(value.player),
	team: { name: value.team.name },
	goals: value.goals,
	assists: value.assists,
	penalties: value.penalties,
});

export const toApiStandingsResult = (value: StandingsResult): ApiStandingsOutput => ({
	standings: value.standings.map(toApiStanding),
});

export const toApiScorersResult = (value: ScorersResult): ApiScorersOutput => ({
	scorers: value.scorers.map(toApiScorer),
});
