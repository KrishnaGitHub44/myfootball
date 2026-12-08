import { Person } from '../../domain/models/Person';

import { PersonDetailServiceOutput } from '../contracts/PersonDetailServiceOutput';
import { mapPersonDetail } from './FootballDataEntityMapper';

export const mapPersonDetailResponse = (response: PersonDetailServiceOutput): Person => mapPersonDetail(response);