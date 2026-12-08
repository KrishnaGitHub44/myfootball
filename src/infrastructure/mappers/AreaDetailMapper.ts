import { Area } from '../../domain/models/Area';

import { AreaDetailServiceOutput } from '../contracts/AreaDetailServiceOutput';
import { mapArea } from './FootballDataEntityMapper';

export const mapAreaDetail = (response: AreaDetailServiceOutput): Area => mapArea(response);