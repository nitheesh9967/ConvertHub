const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const Snippet = require('../models/Snippet');
const FileTransfer = require('../models/FileTransfer');

// GET /snippets — Get user's snippets
router.get('/snippets', protect, async (req, res, next) => {
  try {
    const snippets = await Snippet.find({ authorId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('title language shortId views createdAt');
    res.json(snippets);
  } catch (error) {
    next(error);
  }
});

// GET /files — Get user's files
router.get('/files', protect, async (req, res, next) => {
  try {
    const files = await FileTransfer.find({ uploaderId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('originalName sizeBytes mimeType shortId downloads createdAt expiresAt hasPassword');
    res.json(files);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
