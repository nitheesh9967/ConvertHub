const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const convertUpload = require('../middlewares/convertUpload');
const { convertImage } = require('../services/imageConverter');
const { convertDocument } = require('../services/documentConverter');
const { convertMedia, extractAudio } = require('../services/mediaConverter');
const { imageToPdf } = require('../services/pdfService');

// Cleanup helper
const cleanup = (filePath) => {
  setTimeout(() => {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }, 5 * 60 * 1000); // 5 min
};

// POST /image - Convert image formats
router.post('/image', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { outputFormat, quality, width, height } = req.body;
    if (!outputFormat) return res.status(400).json({ message: 'Output format required.' });
    const result = await convertImage(req.file.path, outputFormat, {
      quality: quality ? parseInt(quality) : undefined,
      width: width ? parseInt(width) : undefined,
      height: height ? parseInt(height) : undefined,
    });
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /document - Convert document formats
router.post('/document', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { outputFormat } = req.body;
    if (!outputFormat) return res.status(400).json({ message: 'Output format required.' });
    const result = await convertDocument(req.file.path, outputFormat);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /audio - Convert audio formats
router.post('/audio', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { outputFormat } = req.body;
    if (!outputFormat) return res.status(400).json({ message: 'Output format required.' });
    const result = await convertMedia(req.file.path, outputFormat);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /video - Convert video formats
router.post('/video', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { outputFormat } = req.body;
    if (!outputFormat) return res.status(400).json({ message: 'Output format required.' });
    const result = await convertMedia(req.file.path, outputFormat);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /extract-audio - Extract audio from video
router.post('/extract-audio', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const result = await extractAudio(req.file.path);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /image-to-pdf - Convert images to PDF
router.post('/image-to-pdf', convertUpload.array('files', 20), async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ message: 'No files uploaded.' });
    const paths = req.files.map((f) => f.path);
    const result = await imageToPdf(paths);
    paths.forEach(cleanup);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

module.exports = router;
