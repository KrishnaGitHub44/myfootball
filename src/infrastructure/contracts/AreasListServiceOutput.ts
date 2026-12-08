import { ServiceAreaDto } from './shared/ServiceAreaDto';
import { ServiceListEnvelope } from './shared/ServiceListEnvelope';

export interface AreasListServiceOutput extends ServiceListEnvelope<ServiceAreaDto> {
    areas: ServiceAreaDto[];
}