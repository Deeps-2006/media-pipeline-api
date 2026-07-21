import { Queue } from 'bullmq';

export const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  maxRetriesPerRequest: null,
};

export const mediaQueue = new Queue('media-processing-queue', { connection });