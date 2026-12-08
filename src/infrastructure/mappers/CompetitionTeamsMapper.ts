import { ResourceCollection } from '../../domain/models/ResourceCollection';
import { TeamSummary } from '../../domain/models/Team';

import { CompetitionTeamsServiceOutput } from '../contracts/CompetitionTeamsServiceOutput';
import { mapTeamSummary } from './FootballDataEntityMapper';

export const mapCompetitionTeams = (response: CompetitionTeamsServiceOutput): ResourceCollection<TeamSummary> => ({
    items: (response.teams || []).map(mapTeamSummary),
});