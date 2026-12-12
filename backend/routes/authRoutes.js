import express from 'express';
import { registerUser, loginUser, getMe,  getKabadiwalas, updateLocation  } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.get('/kabadiwalas', protect, getKabadiwalas);
router.put('/location', protect, updateLocation); 
export default router;