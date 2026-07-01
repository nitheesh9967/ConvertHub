const axios = require('axios');

const JUDGE0_API_URL = process.env.JUDGE0_URL || 'https://judge0-ce.p.rapidapi.com';
const API_KEY = process.env.JUDGE0_API_KEY;

// Language ID mapping for Judge0 CE
const LANGUAGE_MAP = {
  'javascript': 63,
  'python': 71,
  'java': 62,
  'cpp': 54,
  'c': 50,
  'typescript': 74,
  'go': 60,
  'rust': 73,
  'ruby': 72,
  'php': 68,
  'csharp': 51,
  'swift': 83,
  'kotlin': 78,
};

const getLanguageId = (language) => {
  return LANGUAGE_MAP[language.toLowerCase()] || 63;
};

const executeCode = async (sourceCode, language, stdin = '') => {
  const languageId = typeof language === 'number' ? language : getLanguageId(language);
  
  try {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    // Add RapidAPI headers if API key exists (for hosted Judge0)
    if (API_KEY) {
      headers['x-rapidapi-key'] = API_KEY;
      headers['x-rapidapi-host'] = 'judge0-ce.p.rapidapi.com';
    }

    const response = await axios.post(
      `${JUDGE0_API_URL}/submissions?base64_encoded=false&wait=true`,
      {
        source_code: sourceCode,
        language_id: languageId,
        stdin: stdin,
        cpu_time_limit: 5,
        wall_time_limit: 10,
        memory_limit: 128000,
      },
      { headers, timeout: 30000 }
    );

    const { stdout, stderr, compile_output, time, memory, status } = response.data;

    return {
      stdout: stdout || null,
      stderr: stderr || null,
      compileOutput: compile_output || null,
      time: time || null,
      memory: memory || null,
      status: status?.description || 'Unknown',
      statusId: status?.id || 0,
    };
  } catch (error) {
    if (error.response) {
      throw new Error(`Judge0 API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
    }
    throw new Error(`Judge0 Connection Error: ${error.message}`);
  }
};

module.exports = { executeCode, getLanguageId, LANGUAGE_MAP };
