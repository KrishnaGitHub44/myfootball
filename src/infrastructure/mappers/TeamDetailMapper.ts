import { Team } from '../../domain/models/Team';

import { TeamDetailServiceOutput } from '../contracts/TeamDetailServiceOutput';
import { mapTeam } from './FootballDataEntityMapper';

export const mapTeamDetail = (response: TeamDetailServiceOutput): Team => mapTeam(response);