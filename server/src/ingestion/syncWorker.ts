import IORedis from 'ioredis';
import { Queue, Worker } from 'bullmq';

const connection = new IORedis({
  host: process.env.REDIS_HOST || 'redis',
  port: Number(process.env.REDIS_PORT || 6379),
  maxRetriesPerRequest: null
});

export const syncQueue = new Queue('mls-sync-queue', {
  connection: new IORedis({
    host: process.env.REDIS_HOST || 'redis',
    port: Number(process.env.REDIS_PORT || 6379),
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false
  }),
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000
    },
    removeOnComplete: 50,
    removeOnFail: false
  }
});

export const syncWorker = new Worker(
  'mls-sync-queue',
  async (job) => {
    console.log(`MLS attempt ${job.attemptsMade + 1}`);

    const url = process.env.RESO_API_BASE_URL;

    if (!url) {
      throw new Error('RESO API URL is not configured');
    }

    const response = await fetch(url, {
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      throw new Error(`RESO API returned HTTP ${response.status}`);
    }

    await response.text();
    console.log('MLS endpoint responded successfully');
    return { status: 'reachable' };
  },
  { connection }
);

syncWorker.on('failed', (job, error) => {
  console.error(
    new Date().toISOString(),
    `MLS job ${job?.id} failed`,
    `Attempt ${job?.attemptsMade}/3`,
    error.message
  );
});

syncWorker.on('error', (error) => {
  console.error('Worker error:', error.message);
});

syncQueue.on('error', (error) => {
  console.error('Queue error:', error.message);
});
