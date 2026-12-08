import { Match } from '../../domain/models/Match';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { MatchesListServiceOutput } from '../contracts/MatchesListServiceOutput';
import { mapMatch } from './FootballDataEntityMapper';

export const mapMatchesList = (response: MatchesListServiceOutput): ResourceCollection<Match> => ({
    items: (response.matches || []).map(mapMatch),
});