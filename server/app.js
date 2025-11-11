import express from 'express';
import hauntedRouter from './routers/hauntedRouter.js';
import ufoRouter from './routers/ufoRouter.js';
import locationsRouter from './routers/locationsRouter.js';
import statisticsRouter from './routers/statisticsRouter.js';
import timelineRouter from './routers/timelineRouter.js';
import correlationRouter from './routers/correlationRouter.js';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const app = express();

app.use(express.json());

//Serve Static files
app.use(express.static('../client/dist'));

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Paranormal Activity API',
    version: '1.0.0',
    description: 'API for UFO sightings, haunted locations, and related statistics.',
  },
};

const options = {
  swaggerDefinition,
  // Paths to files containing OpenAPI definitions
  apis: ['./routers/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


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
app.use('/api/correlation', correlationRouter);

export default app;
