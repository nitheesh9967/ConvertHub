const express = require('express');
const router = express.Router();
const { nanoid } = require('nanoid');
const Snippet = require('../models/Snippet');
const { optionalAuth } = require('../middlewares/optionalAuth');

router.use(optionalAuth);

// POST / — Create a new snippet
router.post('/', async (req, res, next) => {
  try {
    const { title, content, language, isPublic, expiresAt } = req.body;

    const snippet = await Snippet.create({
      title,
      content,
      language,
      shortId: nanoid(8),
      isPublic,
      expiresAt: expiresAt || null,
      authorId: req.user ? req.user._id : null,
    });

    res.status(201).json(snippet);
  } catch (error) {
    next(error);
  }
});

// GET /:shortId — Retrieve a snippet and increment views
router.get('/:shortId', async (req, res, next) => {
  try {
    const snippet = await Snippet.findOneAndUpdate(
      { shortId: req.params.shortId },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    res.json(snippet);
  } catch (error) {
    next(error);
  }
});

// DELETE /:shortId — Delete a snippet
router.delete('/:shortId', async (req, res, next) => {
  try {
    const snippet = await Snippet.findOneAndDelete({
      shortId: req.params.shortId,
    });

    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    res.json({ message: 'Snippet deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
