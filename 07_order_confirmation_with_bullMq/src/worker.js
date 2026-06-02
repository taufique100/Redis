import {Worker} from 'bullmq';
import {connection} from './queue.js';

const emailWorker = new Worker(
    "emails",
    async job => {
        console.log(`Processing job ${job.id} with data:`, job.data);
        // Simulate email sending
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log(`Email sent for job ${job.id}`);
    },
    {connection}
)

Worker.on('completed', job => {
    console.log(`Job ${job.id} completed successfully.`);
});

worker.on('failed', (job, err) => {
    console.error(`Job ${job.id} failed with error:`, err);
});