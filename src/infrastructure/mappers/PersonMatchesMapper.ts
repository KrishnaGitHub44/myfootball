import { Match } from '../../domain/models/Match';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { PersonMatchesServiceOutput } from '../contracts/PersonMatchesServiceOutput';
import { mapMatch } from './FootballDataEntityMapper';

export const mapPersonMatches = (response: PersonMatchesServiceOutput): ResourceCollection<Match> => ({
    items: (response.matches || []).map(mapMatch),
});