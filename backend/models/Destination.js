import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  toursCount: { type: Number, default: 1 },
  description: { type: String },
}, { timestamps: true });

const Destination = mongoose.model('Destination', destinationSchema);
export default Destination;
