import { FootballDataRepository } from '../domain/football-data.repository';

export class GetFootballData {
    constructor(private readonly repository: FootballDataRepository) {}

    getAreas() {
        return this.repository.getAreas();
    }

    getArea(areaId: number) {
        return this.repository.getArea(areaId);
    }

    getCompetitions(filters?: Parameters<FootballDataRepository['getCompetitions']>[0]) {
        return this.repository.getCompetitions(filters);
    }

    getCompetition(competitionId: string) {
        return this.repository.getCompetition(competitionId);
    }

    getStandings(competitionId: string, filters?: Parameters<FootballDataRepository['getStandings']>[1]) {
        return this.repository.getStandings(competitionId, filters);
    }

    getCompetitionMatches(competitionId: string, filters?: Parameters<FootballDataRepository['getCompetitionMatches']>[1]) {
        return this.repository.getCompetitionMatches(competitionId, filters);
    }

    getCompetitionTeams(competitionId: string, filters?: Parameters<FootballDataRepository['getCompetitionTeams']>[1]) {
        return this.repository.getCompetitionTeams(competitionId, filters);
    }

    getScorers(competitionId: string, filters?: Parameters<FootballDataRepository['getScorers']>[1]) {
        return this.repository.getScorers(competitionId, filters);
    }

    getTeams(filters?: Parameters<FootballDataRepository['getTeams']>[0]) {
        return this.repository.getTeams(filters);
    }

    getTeam(teamId: number) {
        return this.repository.getTeam(teamId);
    }

    getTeamMatches(teamId: number, filters?: Parameters<FootballDataRepository['getTeamMatches']>[1]) {
        return this.repository.getTeamMatches(teamId, filters);
    }

    getPerson(personId: number) {
        return this.repository.getPerson(personId);
    }

    getPersonMatches(personId: number, filters?: Parameters<FootballDataRepository['getPersonMatches']>[1]) {
        return this.repository.getPersonMatches(personId, filters);
    }

    getMatches(filters?: Parameters<FootballDataRepository['getMatches']>[0]) {
        return this.repository.getMatches(filters);
    }

    getMatch(matchId: number) {
        return this.repository.getMatch(matchId);
    }

    getHeadToHead(matchId: number, filters?: Parameters<FootballDataRepository['getHeadToHead']>[1]) {
        return this.repository.getHeadToHead(matchId, filters);
    }
}
