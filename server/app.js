import express from 'express';
import hauntedRouter from './routers/hauntedRouter.js';
import ufoRouter from './routers/ufoRouter.js';
import locationsRouter from './routers/locationsRouter.js';
import statisticsRouter from './routers/statisticsRouter.js';
import timelineRouter from './routers/timelineRouter.js';
import correlationRouter from './routers/correlationRouter.js';

const app = express();

app.use(express.json());

//Serve Static files
app.use(express.static('../client/dist'));


//Routes
app.use('/api/ufo', ufoRouter);
app.use('/api/haunted', hauntedRouter);

app.get('/', (req, res) => {
  res.send('Hello from the backend server!');
});

app.use('/api/haunted', hauntedRouter);
app.use('/api/ufo', ufoRouter);

app.use('/api/locations', locationsRouter);
app.use('/api/statistics/regional', statisticsRouter);
app.use('/api/timeline', timelineRouter);
app.use('/api/correlations', correlationRouter);

export default app;
