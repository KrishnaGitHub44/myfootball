import { ServiceAreaDto } from '../contracts/shared/ServiceAreaDto';
import { ServiceCompetitionSummaryDto } from '../contracts/shared/ServiceCompetitionSummaryDto';
import { ServicePersonSummaryDto } from '../contracts/shared/ServicePersonSummaryDto';
import { ServiceSeasonDto } from '../contracts/shared/ServiceSeasonDto';
import { ServiceTeamSummaryDto } from '../contracts/shared/ServiceTeamSummaryDto';

export interface ServiceMatchDto {
    id: number;
    utcDate: string;
    status: string;
    area?: ServiceAreaDto;
    competition?: ServiceCompetitionSummaryDto;
    season?: ServiceSeasonDto;
    matchday?: number;
    stage?: string;
    group?: string;
    homeTeam: ServiceTeamSummaryDto;
    awayTeam: ServiceTeamSummaryDto;
    score?: {
        winner?: string;
        duration?: string;
        fullTime?: { home?: number; away?: number};
        halfTime?: { home?: number; away?: number };
    };
    lastUpdated?: string;
    goals?: Array<Record<string, unknown>>;
    bookings?: Array<Record<string, unknown>>;
    substitutions?: Array<Record<string, unknown>>;
    referees?: Array<ServicePersonSummaryDto & { type?: string | null }>;
}