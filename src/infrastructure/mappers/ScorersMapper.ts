import { ScorersResult } from '../../domain/models/ScorersResult';

import { ScorersServiceOutput } from '../contracts/ScorersServiceOutput';
import { mapScorer } from './FootballDataEntityMapper';

export const mapScorers = (response: ScorersServiceOutput): ScorersResult => ({
    scorers: response.scorers.map(mapScorer),
});