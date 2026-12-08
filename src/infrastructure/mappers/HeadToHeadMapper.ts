import { Match } from '../../domain/models/Match';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { HeadToHeadServiceOutput } from '../contracts/HeadToHeadServiceOutput';
import { mapMatch } from './FootballDataEntityMapper';

export const mapHeadToHead = (response: HeadToHeadServiceOutput): ResourceCollection<Match> => ({
    items: (response.matches || []).map(mapMatch),
});