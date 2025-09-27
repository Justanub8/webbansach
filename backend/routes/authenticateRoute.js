import express from 'express';
import { login,logout,authMiddleware,getMe } from '../controllers/authenticateController.js';

const router = express.Router();
router.post('/', login);
router.post('/logout', logout);
router.get('/me', authMiddleware, getMe);

export default router;
