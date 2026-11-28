import { Router } from 'express';
import { userModel } from '../models/userModel.js';
import { hashPassword, signToken } from '../utils/crypto.js';
import { requireFields } from '../middleware/validate.js';
import { ValidationError } from '../utils/errors.js';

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

export default router;
