const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SUPPORTED_CONVERSIONS = {
  'jpg-to-png': { from: 'jpg', to: 'png' },
  'png-to-jpg': { from: 'png', to: 'jpg' },
  'jpg-to-webp': { from: 'jpg', to: 'webp' },
  'webp-to-jpg': { from: 'webp', to: 'jpg' },
  'png-to-webp': { from: 'png', to: 'webp' },
  'webp-to-png': { from: 'webp', to: 'png' },
  'heic-to-jpg': { from: 'heic', to: 'jpg' },
  'svg-to-png': { from: 'svg', to: 'png' },
};

const convertImage = async (inputPath, outputFormat, options = {}) => {
  const outputDir = path.join(__dirname, '..', 'uploads', 'converted');
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  const outputName = `converted-${Date.now()}.${outputFormat}`;
  const outputPath = path.join(outputDir, outputName);

  let pipeline = sharp(inputPath);

  if (options.width || options.height) {
    pipeline = pipeline.resize(options.width || null, options.height || null, { fit: 'inside' });
  }

  if (options.quality) {
    if (outputFormat === 'jpg' || outputFormat === 'jpeg') {
      pipeline = pipeline.jpeg({ quality: options.quality });
    } else if (outputFormat === 'png') {
      pipeline = pipeline.png({ quality: options.quality });
    } else if (outputFormat === 'webp') {
      pipeline = pipeline.webp({ quality: options.quality });
    }
  }

  await pipeline.toFormat(outputFormat).toFile(outputPath);
  return { outputPath, outputName };
};

module.exports = { convertImage, SUPPORTED_CONVERSIONS };
