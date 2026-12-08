import { ResourceCollection } from '../../domain/models/ResourceCollection';
import { TeamSummary } from '../../domain/models/Team';

export type GetCompetitionTeamsOutput = ResourceCollection<TeamSummary>;