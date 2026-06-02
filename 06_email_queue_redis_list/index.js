import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

const EMAIL_QUEUE = 'queue:emails';

app.post('/send-email', async (req, res) => {
  const { to, subject, message } = req.body;
  const job = {
    to: req.body.to,
    subject: req.body.subject || 'No Subject',
    message: req.body.message || 'No Message',
    createdAt: new Date().toISOString(),
  }
   await redis.lpush(EMAIL_QUEUE, JSON.stringify(job));

  res.json({ success: true });
});

app.get('/email/process-one', async (req, res) => {
    const rawJob = await redis.rpop(EMAIL_QUEUE);
    if(!rawJob) {
        return res.json({ success: false, message: 'No email jobs in queue' });
    }
    const job = JSON.parse(rawJob);
    res.json({ success: true, job, email: `Simulating sending email to ${job.to} with subject "${job.subject}"` });
});

app.listen(3000, () => {
  console.log('Email queue server running on http://localhost:3000');
});