const jwt = require('jsonwebtoken');

/**
 * Middleware that protects routes requiring authentication.
 * Expects an Authorization header in the format: "Bearer <token>"
 * Attaches the decoded userId to req.userId for use in route handlers.
 */
module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  // Reject if no token is provided
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verify signature and expiry
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // Make userId available to downstream handlers
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
};
