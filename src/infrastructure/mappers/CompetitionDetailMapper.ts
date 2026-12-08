import { Competition } from '../../domain/models/Competition';

import { CompetitionDetailServiceOutput } from '../contracts/CompetitionDetailServiceOutput';
import { mapCompetition } from './FootballDataEntityMapper';

export const mapCompetitionDetail = (response: CompetitionDetailServiceOutput): Competition => mapCompetition(response);