import { Router } from 'express';
import { userModel } from '../models/userModel.js';
import { hashPassword, signToken, verifyPassword } from '../utils/crypto.js';
import { requireFields } from '../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';
import { UnauthorizedError, ValidationError } from '../utils/errors.js';

const router = Router();

router.post('/register', async (req, res, next) => {
  try {
    requireFields(req.body, ['name', 'email', 'password']);
    const { name, email, password, targetRole = '' } = req.body;
    if (String(password).length < 6) {
      throw new ValidationError('Password must be at least 6 characters long');
    }
    const existing = userModel.findByEmail(email);
    if (existing) {
      throw new ValidationError('An account with this email already exists');
    }
    const passwordHash = await hashPassword(password);
    const user = userModel.create({ name, email, passwordHash, targetRole });
    const token = signToken({ id: user.id, email: user.email, name: user.name });
    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    requireFields(req.body, ['email', 'password']);
    const { email, password } = req.body;
    const record = userModel.findByEmail(email);
    if (!record) {
      throw new UnauthorizedError('Invalid email or password');
    }
    const valid = await verifyPassword(password, record.password_hash);
    if (!valid) {
      throw new UnauthorizedError('Invalid email or password');
    }
    const user = userModel.findById(record.id);
    const token = signToken({ id: user.id, email: user.email, name: user.name });
    res.json({ user, token });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireAuth, (req, res, next) => {
  try {
    const user = userModel.findById(req.user.id);
    if (!user) throw new UnauthorizedError('User account not found');
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

router.patch('/profile', requireAuth, async (req, res, next) => {
  try {
    const { name, targetRole, newPassword } = req.body || {};
    if (newPassword !== undefined) {
      if (String(newPassword).length < 6) {
        throw new ValidationError('New password must be at least 6 characters long');
      }
      const hash = await hashPassword(newPassword);
      userModel.updatePassword(req.user.id, hash);
    }
    const user = userModel.updateProfile(req.user.id, {
      name: name?.trim() || null,
      targetRole: targetRole !== undefined ? String(targetRole).trim() : null,
    });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

export default router;
