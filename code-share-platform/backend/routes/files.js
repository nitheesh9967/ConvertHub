const express = require('express');
const router = express.Router();
const path = require('path');
const { nanoid } = require('nanoid');
const upload = require('../middlewares/upload');
const FileTransfer = require('../models/FileTransfer');
const { optionalAuth } = require('../middlewares/optionalAuth');
const bcrypt = require('bcryptjs');

router.use(optionalAuth);

// POST /upload - Upload a file
router.post('/upload', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided.' });
    }

    const fileData = {
      originalName: req.file.originalname,
      s3Key: req.file.key || req.file.filename, // S3 key or local filename
      s3Url: req.file.location || `/uploads/${req.file.filename}`, // S3 URL or local path
      sizeBytes: req.file.size,
      mimeType: req.file.mimetype,
      shortId: nanoid(8),
      uploaderId: req.user ? req.user._id : null,
    };

    // Determine custom validity period
    if (req.body.expiresIn) {
      const hours = parseInt(req.body.expiresIn, 10);
      if (!isNaN(hours) && hours > 0) {
        fileData.expiresAt = new Date(+new Date() + hours * 60 * 60 * 1000);
      }
    }

    // Determine password protection
    if (req.body.password && req.body.password.trim() !== '') {
      fileData.password = await bcrypt.hash(req.body.password, 10);
      fileData.hasPassword = true;
    }

    const fileTransfer = await FileTransfer.create(fileData);
    res.status(201).json(fileTransfer);
  } catch (error) {
    next(error);
  }
});

// GET /:shortId - Get file metadata
router.get('/:shortId', async (req, res, next) => {
  try {
    const file = await FileTransfer.findOne({ shortId: req.params.shortId })
      .select('-password'); // Exclude password hash from metadata query
    if (!file) {
      return res.status(404).json({ message: 'File not found or has expired.' });
    }
    res.json(file);
  } catch (error) {
    next(error);
  }
});

// POST /:shortId/verify - Verify file password
router.post('/:shortId/verify', async (req, res, next) => {
  try {
    const file = await FileTransfer.findOne({ shortId: req.params.shortId });
    if (!file) {
      return res.status(404).json({ message: 'File not found or has expired.' });
    }

    if (!file.hasPassword) {
      return res.json({ success: true });
    }

    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ message: 'Password is required.' });
    }

    const isMatch = await bcrypt.compare(password, file.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password.' });
    }

    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

// GET /:shortId/download - Download file (increments count)
router.get('/:shortId/download', async (req, res, next) => {
  try {
    const file = await FileTransfer.findOne({ shortId: req.params.shortId });
    if (!file) {
      return res.status(404).json({ message: 'File not found or has expired.' });
    }

    // Verify password if protected
    if (file.hasPassword) {
      const { password } = req.query;
      if (!password) {
        return res.status(401).send('<h3>Unauthorized: Password is required to download this file.</h3>');
      }
      const isMatch = await bcrypt.compare(password, file.password);
      if (!isMatch) {
        return res.status(401).send('<h3>Unauthorized: Invalid password.</h3>');
      }
    }

    // Increment downloads count
    file.downloads += 1;
    await file.save();

    // If using S3, redirect to the S3 URL
    if (file.s3Url.startsWith('http')) {
      return res.redirect(file.s3Url);
    }

    // Local file: serve from uploads directory
    const filePath = path.join(__dirname, '..', 'uploads', file.s3Key);
    res.download(filePath, file.originalName);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
