const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');

const getOutputDir = () => {
  const dir = path.join(__dirname, '..', 'uploads', 'converted');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const convertMedia = (inputPath, outputFormat, options = {}) => {
  return new Promise((resolve, reject) => {
    const outputName = `converted-${Date.now()}.${outputFormat}`;
    const outputPath = path.join(getOutputDir(), outputName);
    let command = ffmpeg(inputPath);
    if (options.audioBitrate) command = command.audioBitrate(options.audioBitrate);
    if (options.videoBitrate) command = command.videoBitrate(options.videoBitrate);
    command
      .output(outputPath)
      .on('end', () => resolve({ outputPath, outputName }))
      .on('error', (err) => reject(new Error(`FFmpeg error: ${err.message}. Make sure FFmpeg is installed.`)))
      .run();
  });
};

const extractAudio = (inputPath) => {
  return new Promise((resolve, reject) => {
    const outputName = `audio-${Date.now()}.mp3`;
    const outputPath = path.join(getOutputDir(), outputName);
    ffmpeg(inputPath)
      .noVideo()
      .audioCodec('libmp3lame')
      .output(outputPath)
      .on('end', () => resolve({ outputPath, outputName }))
      .on('error', (err) => reject(new Error(`FFmpeg error: ${err.message}`)))
      .run();
  });
};

module.exports = { convertMedia, extractAudio };
