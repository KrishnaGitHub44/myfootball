import { Area } from './Area';
import { Season } from './Season';

export type CompetitionType = string;

export interface CompetitionSummary {
    id: number;
    name: string;
    code?: string;
    type?: CompetitionType;
    emblem?: string ;
}

export interface Competition extends CompetitionSummary {
    area?: Area;
    currentSeason?: Season;
    seasons?: Season[];
}