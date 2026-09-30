/**
 * Schema and payload validation utilities
 */

const validateContactInput = (req, res, next) => {
  const { name, email, message } = req.body || {};

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Field "name" is required and cannot be empty.'
    });
  }

  if (!email || typeof email !== 'string' || !isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      error: 'Field "email" must be a valid email address.'
    });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 5) {
    return res.status(400).json({
      success: false,
      error: 'Field "message" is required (minimum 5 characters).'
    });
  }

  next();
};

const validateAiQuery = (req, res, next) => {
  const { message, query } = req.body || {};
  const userText = message || query;

  if (!userText || typeof userText !== 'string' || userText.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'A non-empty "message" or "query" string is required.'
    });
  }

  if (userText.length > 500) {
    return res.status(400).json({
      success: false,
      error: 'Message exceeds the maximum permitted length of 500 characters.'
    });
  }

  req.sanitizedQuery = userText.trim();
  next();
};

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

module.exports = {
  validateContactInput,
  validateAiQuery
};
