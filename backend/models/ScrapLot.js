import mongoose from 'mongoose';

const scrapLotSchema = new mongoose.Schema(
  {
    scrapLotId: {
      type: String,
      unique: true,
      required: true,
    },
    generator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    collector: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    recycler: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    material: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    photos: {
      type: [String],
      default: [],
    },
    estimatedWeight: {
      type: Number,
      required: true,
    },
    actualWeight: {
      type: Number,
      default: 0,
    },
    finalWeight: {
      type: Number,
      default: 0,
    },
    pickupAddress: {
      line1: String,
      city: String,
      pincode: String,
    },
    scheduledPickupAt: {
      type: Date,
      default: null,
    },
    isRecurring: {
      type: Boolean,
      default: false,
    },
    recurringFrequency: {
      type: String,
      enum: ['weekly', 'monthly', null],
      default: null,
    },
    isReminderSent: {
      type: Boolean,
      default: false,
    },
    reminders: [
      {
        message: String,
        read: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    estimatedPrice: {
      type: Number,
      default: 0,
    },
    agreedPrice: {
      type: Number,
      default: 0,
    },
    finalPrice: {
      type: Number,
      default: 0,
    },
    co2Saved: {
      type: Number,
      default: 0,
    },
    treesSaved: {
      type: Number,
      default: 0,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid'],
      default: 'pending',
    },
    // ✅ DIRECT PICKUP REQUEST FIELD
    targetPickupRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    status: {
      type: String,
      enum: [
        'uploaded',
        'assigned',
        'collected',
        'in_transit',
        'delivered',
        'recycled',
        'cancelled',
      ],
      default: 'uploaded',
    },
    timeline: [
      {
        status: { type: String },
        note: { type: String },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ScrapLot = mongoose.model('ScrapLot', scrapLotSchema);

export default ScrapLot;