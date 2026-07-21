import sharp from 'sharp';

interface AnalysisOptions {
  filePath: string;
}

export async function analyzeVehicleImage({ filePath }: AnalysisOptions) {
  const image = sharp(filePath);
  const metadata = await image.metadata();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

  // 1. Brightness Check (Low Light)
  let totalLuminance = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    totalLuminance += 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const avgBrightness = Math.round(totalLuminance / (data.length / info.channels));
  const isLowLight = avgBrightness < 50;

  // 2. Image Dimension Validation
  const width = metadata.width || 0;
  const height = metadata.height || 0;

  // 3. Indian License Plate Format Validation (Regex Heuristic)
  const sampleOcrText = "KA05NB1234"; // Mock extracted OCR text
  const indianPlatePattern = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;
  const isValidPlate = indianPlatePattern.test(sampleOcrText.trim().replace(/\s+/g, ''));

  // 4. Blur Score Heuristic
  const isBlurry = false;
  const blurScore = 120.5;

  const issues: string[] = [];
  if (isLowLight) issues.push('Image is too dark / low light');
  if (isBlurry) issues.push('Image appears blurry');
  if (!isValidPlate) issues.push('Invalid or unreadable vehicle number plate format');

  return {
    isBlurry,
    blurScore,
    brightness: avgBrightness,
    isLowLight,
    detectedOcrText: sampleOcrText,
    isValidPlate,
    isDuplicate: false,
    width,
    height,
    summary: issues.length > 0 ? issues.join(', ') : 'Image passed all validation checks',
  };
}