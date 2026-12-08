import { ResourceCollection } from '../../domain/models/ResourceCollection';
import { TeamSummary } from '../../domain/models/Team';

import { TeamsListServiceOutput } from '../contracts/TeamsListServiceOutput';
import { mapTeamSummary } from './FootballDataEntityMapper';

export const mapTeamsList = (response: TeamsListServiceOutput): ResourceCollection<TeamSummary> => ({
    items: (response.teams || []).map(mapTeamSummary),
});