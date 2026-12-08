import express from 'express';
import errorHandler from './middleware/error-handler';
import { FootballDataApiClient } from './infrastructure/football-data-api-client';
import { FootballDataRepositoryAdapter } from './infrastructure/football-data.repository.adapter';
import { GoogleOAuthSessionRepository } from './infrastructure/google-oauth-session.repository';
import { GetFootballData } from './application/get-football-data';
import { AuthService } from './application/auth.service';
import { createFootballDataRoutes } from './presentation/football-data.routes';
import { createAuthRoutes } from './presentation/auth.routes';
import config from './config';

const app = express();
const apiClient = new FootballDataApiClient();
const footballDataRepository = new FootballDataRepositoryAdapter(apiClient);
const getFootballData = new GetFootballData(footballDataRepository);
const authRepository = new GoogleOAuthSessionRepository();
const authService = new AuthService(authRepository);

app.use((req, res, next) => {
	const origin = req.get('Origin');
	if (origin && origin !== config.frontendOrigin) {
		res.status(403).json({ message: 'This FE Origin is not allowed' });
		return;
	}

	if (origin) {
		res.setHeader('Access-Control-Allow-Origin', origin);
		res.setHeader('Access-Control-Allow-Credentials', 'true');
		res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
		res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
		res.setHeader('Vary', 'Origin');
	}

	if (req.method === 'OPTIONS') {
		res.sendStatus(204);
		return;
	}

	next();
});

app.use(express.json());
app.use('/api/auth', createAuthRoutes(authService));
app.use('/api', createFootballDataRoutes(getFootballData));
app.use(errorHandler);

export default app;