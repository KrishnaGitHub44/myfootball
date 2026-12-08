export interface ServicePersonSummaryDto {
    id: number;
    name: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    nationality?: string;
    position?: string;
    shirtNumber?: number;
    lastUpdated?: string;
}