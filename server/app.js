import express from 'express';
import hauntedRouter from './routers/hauntedRouter.js';
import ufoRouter from './routers/ufoRouter.js';

const app = express();
const PORT = 3000;

app.use(express.json());

//Serve Static files
app.use(express.static('../client/dist'));


//Routes
app.use('/api/ufo', ufoRouter);
app.use('/api/haunted', hauntedRouter);

app.get('/', (req, res) => {
  res.send('Hello from the backend server!');
});

await db.connect(process.env.DB_NAME);



export default app;