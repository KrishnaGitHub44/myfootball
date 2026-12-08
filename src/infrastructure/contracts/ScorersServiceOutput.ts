import { ServiceSeasonDto } from './shared/ServiceSeasonDto';
import { ServiceCompetitionDetailDto } from '../models/ServiceCompetitionDetailDto';
import { ServiceScorerDto } from '../models/ServiceScorerDto';

export interface ScorersServiceOutput {
    count?: number;
    competition: ServiceCompetitionDetailDto;
    season: ServiceSeasonDto;
    scorers: ServiceScorerDto[];
    filters?: Record<string, string | number | boolean | null>;
}