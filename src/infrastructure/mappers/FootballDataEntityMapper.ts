import { Area } from '../../domain/models/Area';
import { Competition } from '../../domain/models/Competition';
import { Match } from '../../domain/models/Match';
import { Person } from '../../domain/models/Person';
import { Scorer } from '../../domain/models/Scorer';
import { Season } from '../../domain/models/Season';
import { Standing } from '../../domain/models/Standing';
import { Team, TeamSummary } from '../../domain/models/Team';
import { ServiceAreaDto } from '../contracts/shared/ServiceAreaDto';
import { ServiceSeasonDto } from '../contracts/shared/ServiceSeasonDto';
import { ServicePersonSummaryDto } from '../contracts/shared/ServicePersonSummaryDto';
import { ServiceTeamSummaryDto } from '../contracts/shared/ServiceTeamSummaryDto';
import { ServiceCompetitionDetailDto } from '../models/ServiceCompetitionDetailDto';
import { ServicePersonDetailDto } from '../models/ServicePersonDetailDto';
import { ServiceTeamDetailDto } from '../models/ServiceTeamDetailDto';
import { ServiceMatchDto } from '../models/ServiceMatchDto';
import { ServiceStandingDto } from '../models/ServiceStandingDto';
import { ServiceScorerDto } from '../models/ServiceScorerDto';

export const mapArea = (area: ServiceAreaDto): Area => ({
    id: area.id,
    name: area.name,
});

export const mapTeamSummary = (team: ServiceTeamSummaryDto): TeamSummary => ({
    id: team.id,
    name: team.name,
    shortName: team.shortName,
    tla: team.tla,
    crest: team.crest,
});

export const mapSeason = (season: ServiceSeasonDto): Season => ({
    id: season.id,
    startDate: season.startDate,
    endDate: season.endDate,
    winner: season.winner ? { name: season.winner.name, crest: season.winner.crest } : season.winner,
});

export const mapCompetition = (competition: ServiceCompetitionDetailDto): Competition => ({
    id: competition.id,
    name: competition.name,
    code: competition.code,
    type: competition.type,
    emblem: competition.emblem,
    area: competition.area ? mapArea(competition.area) : undefined,
    currentSeason: competition.currentSeason ? mapSeason(competition.currentSeason) : competition.currentSeason,
    seasons: competition.seasons?.map(mapSeason),
});

export const mapPerson = (person: ServicePersonSummaryDto): Person => ({
    id: person.id,
    name: person.name,
    position: person.position,
});

export const mapPersonDetail = (person: ServicePersonDetailDto): Person => mapPerson(person);

export const mapTeam = (team: ServiceTeamDetailDto): Team => ({
    ...mapTeamSummary(team),
});

export const mapMatch = (match: ServiceMatchDto): Match => ({
    id: match.id,
    utcDate: match.utcDate,
    status: match.status as Match['status'],
    matchday: match.matchday,
    homeTeam: mapTeamSummary(match.homeTeam),
    awayTeam: mapTeamSummary(match.awayTeam),
    score: match.score ? { fullTime: match.score.fullTime } : undefined,
});

export const mapStanding = (standing: ServiceStandingDto): Standing => ({
    type: standing.type,
    table: standing.table.map((row) => ({ team: { name: row.team.name, crest: row.team.crest } })),
});

export const mapScorer = (scorer: ServiceScorerDto): Scorer => ({
    player: mapPerson(scorer.player),
    team: { name: scorer.team.name },
    goals: scorer.goals,
    assists: scorer.assists,
    penalties: scorer.penalties,
});