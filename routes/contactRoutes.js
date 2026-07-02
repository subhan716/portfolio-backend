import express from 'express';
import { sendMessage } from '../controllers/contactController.js';

const router = express.Router();

// POST a new message
router.post('/', sendMessage);

export default router;
