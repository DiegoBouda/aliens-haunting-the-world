/* eslint-disable no-console */
import express from 'express';
import hauntedRouter from './routers/hauntedRouter.js';
import ufoRouter from './routers/ufoRouter.js';
import locationsRouter from './routers/locationsRouter.js';
import statisticsRouter from './routers/statisticsRouter.js';
import timelineRouter from './routers/timelineRouter.js';

import { db } from './db/db.js';
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the backend server!');
});

await db.connect(process.env.DB_NAME);

app.use('/api/haunted', hauntedRouter);
app.use('/api/ufo', ufoRouter);

app.use('/api/locations', locationsRouter);
app.use('/api/statistics/regional', statisticsRouter);
app.use('/api/timeline', timelineRouter);


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

export default app;
