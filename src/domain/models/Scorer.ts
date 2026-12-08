import { Person } from './Person';
export interface Scorer {
    player: Person;
    team: { name: string };
    goals: number;
    assists?: number;
    penalties?: number;
}