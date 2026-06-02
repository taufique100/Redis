
import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.post('/user/:id/json', async (req, res) => {
  const { id } = req.params;
  const userData = req.body;

  await redis.set(`user:${id}:json`, JSON.stringify(userData));
  res.status(200).json({ message: 'User data cached successfully' });
});

app.get('/user/:id/json', async (req, res) => {
  const { id } = req.params;
  const raw = await redis.get(`user:${id}:json`);
  res.json({
    data: raw ? JSON.parse(raw) : null
  })
});

app.post('/user/:id/hash', async (req, res) => {
  const { id } = req.params;
  const userData = req.body;
  await redis.hset(`user:${id}:hash`, userData);
  res.status(200).json({ message: 'User data cached successfully', saveAs: 'hash' });

});

app.get('/user/:id/hash', async (req, res) => {
  const { id } = req.params;
  const user = await redis.hgetall(`user:${id}:hash`);

  res.json({ data: user || {} });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});