import express, { Router } from 'express';
import morgan from 'morgan';
import logger from './logger/winston.logger';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middlewares/error.middleware';

const app = express();
const router = Router();

app.use(
  express.json({
    limit: '16kb',
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: '16kb',
  })
);

app.use(helmet());
app.use(cookieParser());
app.use(express.static('public'));

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(
  morgan('combined', {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

router.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'UP',
    timeStamp: new Date(),
  });
});

app.use(router);

app.use(errorHandler);
export default app;
