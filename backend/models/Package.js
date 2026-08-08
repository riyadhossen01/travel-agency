import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  duration: { type: String, required: true },
  price: { type: Number, required: true },
  featured: { type: Boolean, default: false },
  tourType: { type: String, default: 'Group Tour' },
  image: { type: String, required: true },
  experience: { type: String },
  inclusions: [{ type: String }],
  rating: { type: Number, default: 4.8 },
  reviewsCount: { type: Number, default: 50 },
}, { timestamps: true });

const Package = mongoose.model('Package', packageSchema);
export default Package;
