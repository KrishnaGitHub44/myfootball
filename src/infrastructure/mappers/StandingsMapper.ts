import { StandingsResult } from '../../domain/models/StandingsResult';

import { StandingsServiceOutput } from '../contracts/StandingsServiceOutput';
import { mapStanding } from './FootballDataEntityMapper';

export const mapStandings = (response: StandingsServiceOutput): StandingsResult => ({
    standings: response.standings.map(mapStanding),
});