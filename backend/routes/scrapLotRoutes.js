import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/upload.js';

import {
  createScrapLot,
  getScrapLots,
  getScrapLotById,
  collectScrapLot,
  deliverScrapLot,
  receiveScrapLot,
  getScrapLotByTrackingId,
  requestDirectPickup, // ✅ New function
} from '../controllers/scrapLotController.js';

const router = express.Router();

// ==========================================
// PUBLIC ROUTES
// ==========================================
router.get('/track/:lotId', getScrapLotByTrackingId);

// ==========================================
// PRIVATE ROUTES
// ==========================================
router.post('/', protect, upload.single('photo'), createScrapLot);

// ✅ NEW DIRECT PICKUP ROUTE
router.post('/request-pickup', protect, requestDirectPickup);

router.get('/', protect, getScrapLots);
router.get('/:id', protect, getScrapLotById);
router.patch('/:id/collect', protect, collectScrapLot);
router.patch('/:id/deliver', protect, deliverScrapLot);
router.patch('/:id/receive', protect, receiveScrapLot);

export default router;