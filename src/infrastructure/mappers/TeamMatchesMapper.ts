import { Match } from '../../domain/models/Match';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { TeamMatchesServiceOutput } from '../contracts/TeamMatchesServiceOutput';
import { mapMatch } from './FootballDataEntityMapper';

export const mapTeamMatches = (response: TeamMatchesServiceOutput): ResourceCollection<Match> => ({
    items: (response.matches || []).map(mapMatch),
});