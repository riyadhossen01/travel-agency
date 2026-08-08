import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  userId: { type: String },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  phone: { type: String },
  fromDestination: { type: String },
  toDestination: { type: String },
  departureDate: { type: Date },
  travelClass: { type: String },
  message: { type: String },
  type: { type: String, default: 'Contact', enum: ['Contact', 'Custom Itinerary'] },
  status: { type: String, default: 'Open', enum: ['Open', 'In Progress', 'Resolved'] },
}, { timestamps: true });

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
