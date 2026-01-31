import express from 'express';
import cors from 'cors';

const app = express();
const port = Number(process.env.PORT) || 8080;

app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
  })
);

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/hello', (_req, res) => {
  res.json({ message: 'Hello from Cloud Run API' });
});

app.post('/echo', (req, res) => {
  res.json({ received: req.body });
});

app.listen(port, () => {
  console.log(`API listening on ${port}`);
});
