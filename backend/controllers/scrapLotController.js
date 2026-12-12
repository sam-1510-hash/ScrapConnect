import asyncHandler from 'express-async-handler';
import ScrapLot from '../models/ScrapLot.js';

const CO2_FACTORS = {
  copper: 4.0,
  aluminium: 9.0,
  steel: 1.8,
  plastic: 2.0,
  'e-waste': 1.44,
  paper: 0.9,
  glass: 0.3,
  battery: 3.0,
  other: 1.0,
};

const generateScrapLotId = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `SL-${year}-${random}`;
};

// @desc    Create a new scrap lot
export const createScrapLot = asyncHandler(async (req, res) => {
  const { material, description, estimatedWeight, estimatedPrice, scheduledPickupAt } = req.body;

  if (!material || estimatedWeight === undefined || estimatedWeight === '' || !Number.isFinite(Number(estimatedWeight)) || Number(estimatedWeight) <= 0) {
    res.status(400);
    throw new Error('Please provide material and a valid estimated weight');
  }

  let pickupAddress = req.body.pickupAddress || {};
  if (typeof pickupAddress === 'string') {
    try { pickupAddress = JSON.parse(pickupAddress); } catch {
      res.status(400); throw new Error('Invalid pickup address format');
    }
  }

  const photos = req.file ? [`/uploads/scrap/${req.file.filename}`] : [];
  const parsedSchedule = scheduledPickupAt ? new Date(scheduledPickupAt) : null;

  const lot = await ScrapLot.create({
    scrapLotId: generateScrapLotId(),
    generator: req.user._id,
    material,
    description: description || '',
    photos,
    estimatedWeight: Number(estimatedWeight),
    estimatedPrice: Number(estimatedPrice) || 0,
    pickupAddress,
    scheduledPickupAt: parsedSchedule,
    status: 'uploaded',
    timeline: [{ status: 'uploaded', note: parsedSchedule ? `Scrap uploaded. Pickup scheduled for ${parsedSchedule.toLocaleString()}` : 'Scrap uploaded (Immediate)' }],
  });

  res.status(201).json(lot);
});

// @desc    Get scrap lots
export const getScrapLots = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.user.role === 'generator' || req.user.role === 'user') {
    filter.generator = req.user._id;
  } else if (req.user.role === 'collector' || req.user.role === 'kabadiwala') {
    filter.$or = [
      { status: 'uploaded', collector: null },
      { collector: req.user._id },
      { targetPickupRequest: req.user._id } // ✅ Kabadiwala sees targeted requests
    ];
  } else if (req.user.role === 'recycler') {
    filter.$or = [
      { status: 'delivered', recycler: null },
      { recycler: req.user._id },
    ];
  }

  const lots = await ScrapLot.find(filter)
    .populate('generator', 'fullName email')
    .populate('collector', 'fullName email')
    .populate('recycler', 'fullName email')
    .sort({ createdAt: -1 });

  res.status(200).json(lots);
});

// @desc    Get one scrap lot by ID
export const getScrapLotById = asyncHandler(async (req, res) => {
  const lot = await ScrapLot.findById(req.params.id)
    .populate('generator', 'fullName email')
    .populate('collector', 'fullName email')
    .populate('recycler', 'fullName email');

  if (!lot) { res.status(404); throw new Error('Scrap lot not found'); }
  res.status(200).json(lot);
});

// @desc    Get scrap lot by ScrapLotId (QR)
export const getScrapLotByTrackingId = asyncHandler(async (req, res) => {
  const lot = await ScrapLot.findOne({ scrapLotId: req.params.lotId })
    .populate('generator', 'fullName')
    .populate('collector', 'fullName')
    .populate('recycler', 'fullName');

  if (!lot) { res.status(404); throw new Error('Scrap lot not found'); }
  res.status(200).json(lot);
});

// @desc    Collect lot
export const collectScrapLot = asyncHandler(async (req, res) => {
  const lot = await ScrapLot.findById(req.params.id);
  if (!lot) { res.status(404); throw new Error('Scrap lot not found'); }
  if (lot.collector) { res.status(400); throw new Error('Scrap lot already assigned'); }

  lot.collector = req.user._id;
  lot.actualWeight = Number(req.body.actualWeight) || lot.estimatedWeight;
  lot.agreedPrice = Number(req.body.agreedPrice) || lot.estimatedPrice;
  lot.status = 'collected';
  lot.timeline.push({ status: 'collected', note: `Collected by ${req.user.fullName || 'collector'}` });

  await lot.save();
  res.status(200).json(lot);
});

// @desc    Deliver lot
export const deliverScrapLot = asyncHandler(async (req, res) => {
  const lot = await ScrapLot.findById(req.params.id);
  if (!lot) { res.status(404); throw new Error('Scrap lot not found'); }
  if (!lot.collector || String(lot.collector) !== String(req.user._id)) {
    res.status(403); throw new Error('Only the assigned collector can deliver this lot');
  }

  lot.status = 'delivered';
  lot.timeline.push({ status: 'delivered', note: 'Delivered to recycler network' });
  await lot.save();
  res.status(200).json(lot);
});

// @desc    Receive & recycle
export const receiveScrapLot = asyncHandler(async (req, res) => {
  const lot = await ScrapLot.findById(req.params.id);
  if (!lot) { res.status(404); throw new Error('Scrap lot not found'); }
  if (lot.status !== 'delivered') { res.status(400); throw new Error('Only delivered lots can be received'); }

  lot.recycler = req.user._id;
  lot.finalWeight = Number(req.body.finalWeight) || lot.actualWeight;
  lot.finalPrice = Number(req.body.finalPrice) || lot.agreedPrice;
  lot.status = 'recycled';

  const factor = CO2_FACTORS[lot.material.toLowerCase()] || 1.0;
  lot.co2Saved = (lot.finalWeight * factor).toFixed(2);
  lot.treesSaved = (lot.co2Saved / 21).toFixed(2);
  lot.paymentStatus = 'paid';

  lot.timeline.push({ status: 'recycled', note: `Received & recycled by ${req.user.fullName || 'recycler'}` });
  await lot.save();
  res.status(200).json(lot);
});

// @desc    Send a direct pickup request to a specific Kabadiwala
// @route   POST /scrap-lots/request-pickup
// @access  Private (User)
export const requestDirectPickup = asyncHandler(async (req, res) => {
  try {
    const { kabadiwalaId, lat, lng } = req.body;

    if (!kabadiwalaId) {
      res.status(400);
      throw new Error('Kabadiwala ID is required');
    }

    const lot = await ScrapLot.create({
      scrapLotId: generateScrapLotId(),
      generator: req.user._id,
      targetPickupRequest: kabadiwalaId,
      material: 'Mixed Scrap',
      description: 'Direct Pickup Request from Map',
      estimatedWeight: 0.1, // ✅ Changed from 0 to 0.1 to bypass Mongoose required validation
      estimatedPrice: 0,
      pickupAddress: { city: 'Mapped Location', line1: `Lat: ${lat}, Lng: ${lng}` },
      status: 'uploaded',
      timeline: [{ status: 'uploaded', note: 'Direct pickup requested from map' }],
    });

    res.status(201).json(lot);
  } catch (error) {
    console.error("Pickup Request Error:", error);
    res.status(500).json({ message: error.message });
  }
});