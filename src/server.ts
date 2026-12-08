import app from './app';
import config from './config';

const startServer = () => {
  app.listen(config.port, () => {
    console.log(`Running on http://localhost:${config.port}`);
  });
};

startServer();