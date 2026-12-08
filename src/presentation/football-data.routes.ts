import express from 'express';
import { GetFootballData } from '../application/get-football-data';
import { createFootballDataController } from './football-data.controller';

export const createFootballDataRoutes = (getFootballData: GetFootballData): express.Router => {
    const router = express.Router();
    const controllers = createFootballDataController(getFootballData);

    // router.get('/areas', controllers.getAreas);

    // router.get('/areas/:id', controllers.getArea);


    router.get('/competitions', controllers.getCompetitions);

    router.get('/competitions/:id', controllers.getCompetition);

    router.get('/competitions/:id/standings', controllers.getStandings);

    router.get('/competitions/:id/matches', controllers.getCompetitionMatches);

    router.get('/competitions/:id/teams', controllers.getCompetitionTeams);

    router.get('/competitions/:id/scorers', controllers.getScorers);


    router.get('/teams', controllers.getTeams);

    router.get('/teams/:id', controllers.getTeam);

    router.get('/teams/:id/matches', controllers.getTeamMatches);


    router.get('/persons/:id', controllers.getPerson);

    router.get('/persons/:id/matches', controllers.getPersonMatches);


    router.get('/matches', controllers.getMatches);

    router.get('/matches/:id', controllers.getMatch);

    router.get('/matches/:id/head2head', controllers.getHeadToHead);


    return router;
};