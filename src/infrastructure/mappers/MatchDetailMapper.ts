import { Match } from '../../domain/models/Match';

import { MatchDetailServiceOutput } from '../contracts/MatchDetailServiceOutput';
import { mapMatch } from './FootballDataEntityMapper';

export const mapMatchDetail = (response: MatchDetailServiceOutput): Match => mapMatch(response);