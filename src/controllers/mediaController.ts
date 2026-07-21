import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { mediaQueue } from '../config/queue';

const prisma = new PrismaClient();

// 1. Upload API
export async function uploadImage(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const task = await prisma.mediaTask.create({
      data: {
        originalName: req.file.originalname,
        filePath: req.file.path,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        status: 'PENDING',
      },
    });

    // Enqueue background job
    await mediaQueue.add('analyze-image', {
      taskId: task.id,
      filePath: task.filePath,
    });

    return res.status(202).json({
      message: 'Image uploaded and queued for processing successfully',
      taskId: task.id,
      status: task.status,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

// 2. Fetch Status & Analysis Results APIs
export async function getTaskStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ error: 'Invalid or missing task ID' });
    }

    const task = await prisma.mediaTask.findUnique({
      where: { id },
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    return res.json({
      taskId: task.id,
      status: task.status,
      failureReason: task.errorReason,
      result: task.analysisResults ?? null,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}