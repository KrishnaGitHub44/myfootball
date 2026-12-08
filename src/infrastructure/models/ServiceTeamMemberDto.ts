import { ServiceContractDto } from './ServiceContractDto';
import { ServicePersonSummaryDto } from '../contracts/shared/ServicePersonSummaryDto';

export interface ServiceTeamMemberDto extends ServicePersonSummaryDto {
    marketValue?: number;
    contract?: ServiceContractDto;
}