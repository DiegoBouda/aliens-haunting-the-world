import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  const { groupBy } = req.query;
  // eslint-disable-next-line no-console
  console.log('Received groupBy param:', groupBy);

  // Stub (mock) data
  const sampleStats = [
    { area: 'California', ufo: 12, haunted: 8 },
    { area: 'New Mexico', ufo: 20, haunted: 2 },
    { area: 'Texas', ufo: 15, haunted: 5 },
  ];

  res.json(sampleStats);
});

export default router;