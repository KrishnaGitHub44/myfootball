import { ResourceCollection } from '../../domain/models/ResourceCollection';
import { TeamSummary } from '../../domain/models/Team';

export type GetTeamsOutput = ResourceCollection<TeamSummary>;