import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userEmail: { type: String, required: true },
  userName: { type: String },
  packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
  travelers: { type: Number, default: 1 },
  totalPrice: { type: Number, required: true },
  status: { type: String, default: 'Pending', enum: ['Pending', 'Confirmed', 'Cancelled'] },
  bookingDate: { type: Date, default: Date.now },
  paymentMethod: { type: String, default: 'None' },
  transactionId: { type: String, default: '' },
  paymentStatus: { type: String, default: 'Pending', enum: ['Pending', 'Paid', 'Failed'] },
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
