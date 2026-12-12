import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    password: { type: String, required: true, minlength: 8 },
    role: {
      type: String,
      enum: ['user', 'kabadiwala', 'recycler', 'admin'],
      default: 'user',
    },
    city: { type: String, default: '' },
    walletBalance: { type: Number, default: 0 },
    collectorProfile: {
      serviceRadius: { type: Number, default: 10 },
      isVerified: { type: Boolean, default: false },
      totalPickups: { type: Number, default: 0 },
    },
    recyclerProfile: {
      companyName: { type: String, default: '' },
      licenseNumber: { type: String, default: '' },
      materialsAccepted: [{ type: String }],
      isVerified: { type: Boolean, default: false },
    },
        location: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
      address: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);