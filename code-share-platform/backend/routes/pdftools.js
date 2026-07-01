const express = require('express');
const router = express.Router();
const fs = require('fs');
const convertUpload = require('../middlewares/convertUpload');
const { mergePDFs, splitPDF, rotatePDF, addWatermark, removePages } = require('../services/pdfService');

const cleanup = (filePath) => {
  setTimeout(() => {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }, 5 * 60 * 1000);
};

// POST /merge
router.post('/merge', convertUpload.array('files', 20), async (req, res, next) => {
  try {
    if (!req.files || req.files.length < 2) return res.status(400).json({ message: 'At least 2 PDF files required.' });
    const paths = req.files.map((f) => f.path);
    const result = await mergePDFs(paths);
    paths.forEach(cleanup);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /split
router.post('/split', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { ranges } = req.body;
    let parsedRanges = [];
    try {
      parsedRanges = JSON.parse(ranges || '[]');
    } catch (e) {
      if (ranges && typeof ranges === 'string') {
        parsedRanges = ranges.split(',').map(r => {
          const parts = r.split('-').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
          if (parts.length === 1) return { start: parts[0], end: parts[0] };
          if (parts.length === 2) return { start: parts[0], end: parts[1] };
          return null;
        }).filter(Boolean);
      }
    }
    if (!parsedRanges.length) return res.status(400).json({ message: 'Ranges required, e.g. [{"start":1,"end":3}] or [[1,3],[5,5]] or "1-3, 5"' });
    const results = await splitPDF(req.file.path, parsedRanges);
    cleanup(req.file.path);
    // Return first split file for simplicity
    results.forEach((r) => cleanup(r.outputPath));
    res.download(results[0].outputPath, results[0].outputName);
  } catch (err) { next(err); }
});

// POST /rotate
router.post('/rotate', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const angle = parseInt(req.body.angle || '90');
    const result = await rotatePDF(req.file.path, angle);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /watermark
router.post('/watermark', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Watermark text required.' });
    const result = await addWatermark(req.file.path, text);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

// POST /remove-pages
router.post('/remove-pages', convertUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const { pages } = req.body;
    let parsedPages = [];
    try {
      parsedPages = JSON.parse(pages || '[]');
    } catch (e) {
      if (pages && typeof pages === 'string') {
        parsedPages = pages.split(',').map((p) => parseInt(p.trim())).filter((p) => !isNaN(p));
      }
    }
    if (!parsedPages.length) return res.status(400).json({ message: 'Page numbers required, e.g. [1,3,5] or "1,3,5"' });
    const result = await removePages(req.file.path, parsedPages);
    cleanup(req.file.path);
    cleanup(result.outputPath);
    res.download(result.outputPath, result.outputName);
  } catch (err) { next(err); }
});

module.exports = router;
