import express from 'express';
import { getAsyncLogger } from '../logger/asyncLogger.js';

const router = express.Router();
const log = getAsyncLogger('Routes');

router.get('/', (req, res) => {
  log.func('root').info('Root endpoint hit');
  res.json({ message: 'Hello from Ticket Support Backend!' });
});

export default router;