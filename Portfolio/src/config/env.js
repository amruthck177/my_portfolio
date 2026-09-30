const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  env: process.env.NODE_ENV || 'development',
  cors: {
    allowedOrigins: process.env.ALLOWED_ORIGINS 
      ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
      : '*'
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100,
    chatMax: parseInt(process.env.CHAT_RATE_LIMIT_MAX, 10) || 30
  },
  owner: {
    name: process.env.OWNER_NAME || 'Amruth CK',
    email: process.env.OWNER_EMAIL || 'amruthck123@gmail.com',
    github: process.env.GITHUB_URL || 'https://github.com/amruthck177',
    linkedin: process.env.LINKEDIN_URL || 'https://www.linkedin.com/in/amruthck22',
    leetcode: process.env.LEETCODE_URL || 'https://leetcode.com/u/AMRUTHCK/'
  },
  ai: {
    geminiApiKey: process.env.GEMINI_API_KEY || null,
    openaiApiKey: process.env.OPENAI_API_KEY || null
  }
};

module.exports = config;
