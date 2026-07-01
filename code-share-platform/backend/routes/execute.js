const express = require('express');
const router = express.Router();
const { executeCode, LANGUAGE_MAP } = require('../services/judge0Service');

// POST / - Execute code
router.post('/', async (req, res, next) => {
  try {
    const { sourceCode, language, stdin } = req.body;

    if (!sourceCode || !sourceCode.trim()) {
      return res.status(400).json({ message: 'Source code is required.' });
    }

    const result = await executeCode(sourceCode, language || 'javascript', stdin || '');
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// GET /languages - Return supported languages
router.get('/languages', (req, res) => {
  const languages = Object.entries(LANGUAGE_MAP).map(([name, id]) => ({ name, id }));
  res.json(languages);
});

module.exports = router;
