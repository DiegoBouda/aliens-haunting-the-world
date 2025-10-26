import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  const { type, startDate, endDate } = req.query;
  // eslint-disable-next-line no-console
  console.log('Received query params:', { type, startDate, endDate });

  const sampleTimeline = [
    { date: '2000-01', ufo: 5, haunted: 2 },
    { date: '2001-01', ufo: 8, haunted: 4 },
    { date: '2002-01', ufo: 10, haunted: 5 },
  ];

  res.json(sampleTimeline);
});

export default router;