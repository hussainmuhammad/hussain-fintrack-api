const xss = require('xss');

/**
 * XSS Protection Middleware
 * Sanitizes user input in req.body and req.query to prevent XSS attacks
 */
module.exports = (req, res, next) => {
  const sanitizeObjectRecursive = (obj) => {
    if (typeof obj === 'string') {
      return xss(obj);
    }

    if (typeof obj === 'object' && obj !== null) {
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          obj[key] = sanitizeObjectRecursive(obj[key]);
        }
      }
    }

    return obj;
  };

  try {
    if (req.body) {
      req.body = sanitizeObjectRecursive(req.body);
    }

    if (req.query) {
      req.query = sanitizeObjectRecursive(req.query);
    }

    next();
  } catch (err) {
    console.error('XSS sanitization error:', err);
    next();
  }
};
