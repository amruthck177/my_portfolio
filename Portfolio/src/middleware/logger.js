const morgan = require('morgan');
const config = require('../config/env');

const format = config.env === 'production' 
  ? 'combined' 
  : ':method :url :status :response-time ms - :res[content-length]';

const requestLogger = morgan(format, {
  skip: (req) => req.url.startsWith('/favicon') || req.url.startsWith('/assets')
});

module.exports = requestLogger;
