/*
  Warnings:

  - You are about to drop the column `analysisResults` on the `MediaTask` table. All the data in the column will be lost.
  - You are about to drop the column `errorReason` on the `MediaTask` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "MediaTask" DROP COLUMN "analysisResults",
DROP COLUMN "errorReason",
ADD COLUMN     "failureReason" TEXT;

-- CreateTable
CREATE TABLE "AnalysisResult" (
    "id" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "isBlurry" BOOLEAN NOT NULL DEFAULT false,
    "blurScore" DOUBLE PRECISION,
    "brightness" DOUBLE PRECISION,
    "isLowLight" BOOLEAN NOT NULL DEFAULT false,
    "detectedOcrText" TEXT,
    "isValidPlate" BOOLEAN NOT NULL DEFAULT false,
    "isDuplicate" BOOLEAN NOT NULL DEFAULT false,
    "width" INTEGER,
    "height" INTEGER,
    "summary" TEXT,
    "rawOutput" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnalysisResult_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AnalysisResult_taskId_key" ON "AnalysisResult"("taskId");

-- AddForeignKey
ALTER TABLE "AnalysisResult" ADD CONSTRAINT "AnalysisResult_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "MediaTask"("id") ON DELETE CASCADE ON UPDATE CASCADE;
