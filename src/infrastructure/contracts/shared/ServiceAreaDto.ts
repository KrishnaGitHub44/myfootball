export interface ServiceAreaDto {
    id: number;
    name: string;
    code?: string;
    countryCode?: string;
    flag?: string;
    parentAreaId?: number;
    parentArea?: string;
    childAreas?: ServiceAreaDto[];
}