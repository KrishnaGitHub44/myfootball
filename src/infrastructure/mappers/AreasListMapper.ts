import { Area } from '../../domain/models/Area';
import { ResourceCollection } from '../../domain/models/ResourceCollection';

import { AreasListServiceOutput } from '../contracts/AreasListServiceOutput';
import { mapArea } from './FootballDataEntityMapper';

export const mapAreasList = (response: AreasListServiceOutput): ResourceCollection<Area> => ({
    items: (response.areas || []).map(mapArea),
});