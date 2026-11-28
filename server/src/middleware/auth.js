import { verifyToken } from '../utils/crypto.js';
import { UnauthorizedError } from '../utils/errors.js';

function extractBearer(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return null;
}

export function requireAuth(req, _res, next) {
  const token = extractBearer(req);
  if (!token) {
    return next(new UnauthorizedError('Missing Bearer token'));
  }
  try {
    req.user = verifyToken(token);
    return next();
  } catch {
    return next(new UnauthorizedError('Invalid or expired token'));
  }
}

export function optionalAuth(req, _res, next) {
  const token = extractBearer(req);
  if (token) {
    try {
      req.user = verifyToken(token);
    } catch {
      req.user = null;
    }
  } else {
    req.user = null;
  }
  next();
}
