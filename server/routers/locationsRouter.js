import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  const { type, state, startDate, endDate } = req.query;
  // eslint-disable-next-line no-console
  console.log('Received query params:', { type, state, startDate, endDate });

  const sampleLocations = [
    {
      name: 'Roswell UFO Crash Site',
      type: 'ufo',
      state: 'New Mexico',
      coordinates: { lat: 33.3943, lng: -104.5230 },
      date: '1947-07-08',
      description: 'Famous site of alleged UFO crash.'
    },
    {
      name: 'Winchester Mystery House',
      type: 'haunted',
      state: 'California',
      coordinates: { lat: 37.3184, lng: -121.9500 },
      date: '1906-09-10',
      description: 'Reportedly haunted mansion with endless rooms.'
    }
  ];

  res.json(sampleLocations);
});

export default router;