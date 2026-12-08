import { ServiceSeasonDto } from './shared/ServiceSeasonDto';
import { ServiceCompetitionDetailDto } from '../models/ServiceCompetitionDetailDto';
import { ServiceStandingDto } from '../models/ServiceStandingDto';

export interface StandingsServiceOutput {
    competition: ServiceCompetitionDetailDto;
    season: ServiceSeasonDto;
    standings: ServiceStandingDto[];
    filters?: Record<string, string | number | boolean | null>;
}