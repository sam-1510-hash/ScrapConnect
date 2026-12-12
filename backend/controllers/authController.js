import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// @desc   Register user
// @route  POST /api/auth/register
export const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, phone, password, role, city } = req.body;

  if (!fullName || !email || !phone || !password || !role) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const user = await User.create({ fullName, email, phone, password, role, city });

  res.status(201).json({
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  });
});

// @desc   Login user
// @route  POST /api/auth/login
export const loginUser = asyncHandler(async (req, res) => {
  const { loginId, password, role } = req.body;

  const user = await User.findOne({
    $or: [{ email: loginId?.toLowerCase() }, { phone: loginId }],
  });

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  if (role && user.role !== role) {
    res.status(403);
    throw new Error(`This account is not registered as ${role}`);
  }

  res.json({
    _id: user._id,
    name: user.fullName,       
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  });
});

// @desc   Get current user
// @route  GET /api/auth/me
export const getMe = asyncHandler(async (req, res) => {
  res.json(req.user);
});

// @desc    Get all registered Kabadiwalas
// @route   GET /api/auth/kabadiwalas
// @access  Private
export const getKabadiwalas = asyncHandler(async (req, res) => {
  const kabadiwalas = await User.find({ 
    role: { $in: ['kabadiwala', 'collector'] } 
  }).select('fullName city phone location');
  
  res.status(200).json(kabadiwalas);
});

// @desc    Update Kabadiwala's location (Latitude & Longitude)
// @route   PUT /api/auth/location
// @access  Private (Kabadiwala / Collector)
export const updateLocation = asyncHandler(async (req, res) => {
  const { lat, lng, address } = req.body;

  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.location = {
    lat: lat || user.location?.lat,
    lng: lng || user.location?.lng,
    address: address || user.location?.address || 'Updated via GPS',
  };

  await user.save();
  res.status(200).json({ success: true, location: user.location });
});