import { onRequest } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';

export const helloFunction = onRequest((req, res) => {
  logger.info('helloFunction called', { method: req.method });
  res.json({ message: 'Hello from Cloud Functions' });
});
