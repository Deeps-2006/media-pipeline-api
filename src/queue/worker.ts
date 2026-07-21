import { Worker, Job } from 'bullmq';
import { connection } from '../config/queue';
import { PrismaClient } from '@prisma/client';
import { analyzeVehicleImage } from '../services/imageAnalyzer';

const prisma = new PrismaClient();

export const mediaWorker = new Worker(
  'media-processing-queue',
  async (job: Job) => {
    const { taskId, filePath } = job.data;

    // Update status to PROCESSING[cite: 1]
    await prisma.mediaTask.update({
      where: { id: taskId },
      data: { status: 'PROCESSING' },
    });

    try {
      // Perform Analysis[cite: 1]
      const results = await analyzeVehicleImage({ filePath });

      // Save Results & Mark COMPLETED[cite: 1]
      await (prisma as any).analysisResult.create({
        data: {
          taskId,
          ...results,
        },
      });

      await prisma.mediaTask.update({
        where: { id: taskId },
        data: { status: 'COMPLETED' },
      });
    } catch (error: any) {
      // Handle Failure[cite: 1]
      await prisma.mediaTask.update({
        where: { id: taskId },
        data: {
          status: 'FAILED',
          failureReason: error.message || 'Unknown processing error',
        },
      });
      throw error;
    }
  },
  { connection }
);