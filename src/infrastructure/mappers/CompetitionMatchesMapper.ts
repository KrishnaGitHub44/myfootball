import { Match } from '../../domain/models/Match';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { CompetitionMatchesServiceOutput } from '../contracts/CompetitionMatchesServiceOutput';
import { mapMatch } from './FootballDataEntityMapper';

export const mapCompetitionMatches = (response: CompetitionMatchesServiceOutput): ResourceCollection<Match> => ({
    items: (response.matches || []).map(mapMatch),
});