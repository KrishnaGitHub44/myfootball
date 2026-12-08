import { Competition } from '../../domain/models/Competition';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { CompetitionsListServiceOutput } from '../contracts/CompetitionsListServiceOutput';
import { mapCompetition } from './FootballDataEntityMapper';

export const mapCompetitionsList = (response: CompetitionsListServiceOutput): ResourceCollection<Competition> => ({
    items: (response.competitions || []).map(mapCompetition),
});