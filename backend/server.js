import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

import Package from './models/Package.js';
import Destination from './models/Destination.js';
import Booking from './models/Booking.js';
import Inquiry from './models/Inquiry.js';
import Newsletter from './models/Newsletter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Database Fallback Data
const fallbackPackages = [
  {
    _id: '660f1b2c4f8d2b3c4a000001',
    title: 'Loire Valley Explorer',
    location: 'France',
    duration: '5 Days / 4 Nights',
    price: 488,
    tourType: 'Group Tour',
    image: '/assets/images/packages/loire_valley.png',
    experience: 'Chateaux tour, wine tasting, guided history',
    inclusions: ['Hotels', 'Flights', 'Meals', 'Visa Assistance'],
    featured: true,
    rating: 4.9,
    reviewsCount: 142
  },
  {
    _id: '660f1b2c4f8d2b3c4a000002',
    title: 'Grand French Escape',
    location: 'Paris & Riviera',
    duration: '8 Days / 7 Nights',
    price: 899,
    tourType: 'Solo Tour',
    image: '/assets/images/packages/french_escape.png',
    experience: 'Eiffel tower skip-the-line, riviera yacht cruise, French cuisine classes',
    inclusions: ['Hotels', 'Flights', 'Meals', 'Tour Guide'],
    featured: true,
    rating: 4.8,
    reviewsCount: 96
  },
  {
    _id: '660f1b2c4f8d2b3c4a000003',
    title: 'Magical Tokyo & Kyoto',
    location: 'Japan',
    duration: '6 Days / 5 Nights',
    price: 650,
    tourType: 'Group Tour',
    image: '/assets/images/packages/city_adventure.png',
    experience: 'Shibuya crossing, bullet train, traditional tea ceremony, Mount Fuji view',
    inclusions: ['Hotels', 'Meals', 'Tour Guide', 'Bullet Train'],
    featured: true,
    rating: 4.7,
    reviewsCount: 110
  },
  {
    _id: '660f1b2c4f8d2b3c4a000004',
    title: 'Petra & Desert Adventure',
    location: 'Jordan',
    duration: '7 Days / 6 Nights',
    price: 520,
    tourType: 'Adventure Tour',
    image: '/assets/images/packages/petra_adventure.png',
    experience: 'Petra Treasury walk, Wadi Rum camping, Dead Sea swim',
    inclusions: ['Hotels', 'Meals', 'Tour Guide', 'Local Transfers'],
    featured: false,
    rating: 4.9,
    reviewsCount: 64
  },
  {
    _id: '660f1b2c4f8d2b3c4a000005',
    title: 'Banff & Rocky Mountains Retreat',
    location: 'Canada',
    duration: '6 Days / 5 Nights',
    price: 750,
    tourType: 'Group Tour',
    image: '/assets/images/destinations/canada.png',
    experience: 'Explore Lake Louise, drive the Icefields Parkway, soak in Banff Upper Hot Springs',
    inclusions: ['Hotels', 'Flights', 'Meals', 'Tour Guide'],
    featured: true,
    rating: 4.9,
    reviewsCount: 88
  },
  {
    _id: '660f1b2c4f8d2b3c4a000006',
    title: 'Tropical Negril & Reggae Cruise',
    location: 'Jamaica',
    duration: '7 Days / 6 Nights',
    price: 620,
    tourType: 'Solo Tour',
    image: '/assets/images/destinations/jamaica.png',
    experience: 'Relax on Seven Mile Beach, catamaran cruise with snorkelling, Bob Marley museum tour',
    inclusions: ['Hotels', 'Meals', 'Drinks', 'Airport Transfers'],
    featured: true,
    rating: 4.8,
    reviewsCount: 74
  },
  {
    _id: '660f1b2c4f8d2b3c4a000007',
    title: 'New York City Highlights & Broadway',
    location: 'United States',
    duration: '5 Days / 4 Nights',
    price: 990,
    tourType: 'Group Tour',
    image: '/assets/images/destinations/usa.png',
    experience: 'Statue of Liberty ferry, Times Square exploration, Empire State observatory, Broadway show ticket',
    inclusions: ['Hotels', 'Broadway Tickets', 'Meals', 'Tour Guide'],
    featured: true,
    rating: 4.7,
    reviewsCount: 104
  }
];

const fallbackDestinations = [
  {
    _id: '660f1b2c4f8d2b3c4a000011',
    name: 'Canada',
    image: '/assets/images/destinations/canada.png',
    toursCount: 12,
    description: 'Rocky Mountains, alpine lakes, and vibrant metropolitan cities.'
  },
  {
    _id: '660f1b2c4f8d2b3c4a000012',
    name: 'Jamaica',
    image: '/assets/images/destinations/jamaica.png',
    toursCount: 8,
    description: 'White sand beaches, pristine rainforests, and rich musical heritage.'
  },
  {
    _id: '660f1b2c4f8d2b3c4a000013',
    name: 'United States',
    image: '/assets/images/destinations/usa.png',
    toursCount: 15,
    description: 'Iconic skyscrapers, Broadway shows, and sprawling national parks.'
  },
  {
    _id: '660f1b2c4f8d2b3c4a000014',
    name: 'Jordan',
    image: '/assets/images/destinations/jordan.png',
    toursCount: 6,
    description: 'The ancient rose-red city of Petra and desert camping under the stars.'
  }
];

let inMemoryBookings = [];
let inMemoryInquiries = [];
let inMemoryNewsletter = [];

let isDbConnected = false;

// Database Connection with Fallback
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wizfair';
mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 })
  .then(() => {
    console.log('Successfully connected to MongoDB');
    isDbConnected = true;
  })
  .catch((err) => {
    console.warn('\n⚠️ MongoDB connection failed. Falling back to IN-MEMORY DATABASE mode.');
    console.warn('All read/write operations will persist in server memory only.\n');
    isDbConnected = false;
  });

// Routes

// 1. Packages
app.get('/api/packages', async (req, res) => {
  try {
    if (isDbConnected) {
      const packages = await Package.find({});
      res.json(packages);
    } else {
      res.json(fallbackPackages);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving packages', error: error.message });
  }
});

app.get('/api/packages/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (isDbConnected) {
      const pkg = await Package.findById(id);
      if (!pkg) return res.status(404).json({ message: 'Package not found' });
      res.json(pkg);
    } else {
      const pkg = fallbackPackages.find(p => p._id === id);
      if (!pkg) return res.status(404).json({ message: 'Package not found' });
      res.json(pkg);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving package details', error: error.message });
  }
});

// 2. Destinations
app.get('/api/destinations', async (req, res) => {
  try {
    if (isDbConnected) {
      const destinations = await Destination.find({});
      res.json(destinations);
    } else {
      res.json(fallbackDestinations);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving destinations', error: error.message });
  }
});

// 3. Bookings
app.post('/api/bookings', async (req, res) => {
  try {
    const { userId, userEmail, userName, packageId, travelers, totalPrice, paymentMethod, transactionId, paymentStatus } = req.body;
    
    if (!userId || !userEmail || !packageId || !totalPrice) {
      return res.status(400).json({ message: 'Missing required booking fields' });
    }

    if (isDbConnected) {
      const newBooking = new Booking({
        userId,
        userEmail,
        userName,
        packageId,
        travelers,
        totalPrice,
        paymentMethod: paymentMethod || 'None',
        transactionId: transactionId || '',
        paymentStatus: paymentStatus || 'Pending',
        status: (paymentStatus === 'Paid') ? 'Confirmed' : 'Pending'
      });
      const savedBooking = await newBooking.save();
      const populated = await Booking.findById(savedBooking._id).populate('packageId');
      res.status(201).json(populated);
    } else {
      // Find package in fallback packages
      const pkg = fallbackPackages.find(p => p._id === packageId);
      const newBooking = {
        _id: `mock-booking-${Math.random().toString(36).substr(2, 9)}`,
        userId,
        userEmail,
        userName,
        packageId: pkg || { _id: packageId, title: 'Unknown Tour', price: totalPrice / (travelers || 1) },
        travelers,
        totalPrice,
        paymentMethod: paymentMethod || 'None',
        transactionId: transactionId || '',
        paymentStatus: paymentStatus || 'Pending',
        status: (paymentStatus === 'Paid') ? 'Confirmed' : 'Pending',
        bookingDate: new Date()
      };
      inMemoryBookings.push(newBooking);
      res.status(201).json(newBooking);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
});

app.get('/api/bookings/user/:email', async (req, res) => {
  try {
    const email = req.params.email;
    if (isDbConnected) {
      const bookings = await Booking.find({ userEmail: email }).populate('packageId');
      res.json(bookings);
    } else {
      const bookings = inMemoryBookings.filter(b => b.userEmail === email);
      res.json(bookings);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user bookings', error: error.message });
  }
});

app.put('/api/bookings/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { travelers, totalPrice } = req.body;
    
    if (isDbConnected) {
      const updated = await Booking.findByIdAndUpdate(
        id,
        { travelers, totalPrice },
        { new: true }
      ).populate('packageId');
      
      if (!updated) return res.status(404).json({ message: 'Booking not found' });
      res.json(updated);
    } else {
      const idx = inMemoryBookings.findIndex(b => b._id === id);
      if (idx === -1) return res.status(404).json({ message: 'Booking not found' });
      
      inMemoryBookings[idx] = {
        ...inMemoryBookings[idx],
        travelers: Number(travelers),
        totalPrice: Number(totalPrice)
      };
      res.json(inMemoryBookings[idx]);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking', error: error.message });
  }
});

// 4. Inquiries & Custom Itinerary requests
app.post('/api/inquiries', async (req, res) => {
  try {
    const {
      userId,
      userName,
      userEmail,
      phone,
      fromDestination,
      toDestination,
      departureDate,
      travelClass,
      message,
      type
    } = req.body;

    if (!userName || !userEmail) {
      return res.status(400).json({ message: 'Name and Email are required' });
    }

    if (isDbConnected) {
      const newInquiry = new Inquiry({
        userId,
        userName,
        userEmail,
        phone,
        fromDestination,
        toDestination,
        departureDate,
        travelClass,
        message,
        type: type || 'Contact'
      });
      const savedInquiry = await newInquiry.save();
      res.status(201).json(savedInquiry);
    } else {
      const newInquiry = {
        _id: `mock-inquiry-${Math.random().toString(36).substr(2, 9)}`,
        userId,
        userName,
        userEmail,
        phone,
        fromDestination,
        toDestination,
        departureDate,
        travelClass,
        message,
        type: type || 'Contact',
        status: 'Open',
        createdAt: new Date()
      };
      inMemoryInquiries.push(newInquiry);
      res.status(201).json(newInquiry);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error logging inquiry', error: error.message });
  }
});

app.get('/api/inquiries/user/:email', async (req, res) => {
  try {
    const email = req.params.email;
    if (isDbConnected) {
      const inquiries = await Inquiry.find({ userEmail: email });
      res.json(inquiries);
    } else {
      const inquiries = inMemoryInquiries.filter(i => i.userEmail === email);
      res.json(inquiries);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user inquiries', error: error.message });
  }
});

app.put('/api/inquiries/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { fromDestination, toDestination, departureDate, travelClass, message } = req.body;
    
    if (isDbConnected) {
      const updated = await Inquiry.findByIdAndUpdate(
        id,
        { fromDestination, toDestination, departureDate, travelClass, message },
        { new: true }
      );
      if (!updated) return res.status(404).json({ message: 'Inquiry not found' });
      res.json(updated);
    } else {
      const idx = inMemoryInquiries.findIndex(i => i._id === id);
      if (idx === -1) return res.status(404).json({ message: 'Inquiry not found' });
      
      inMemoryInquiries[idx] = {
        ...inMemoryInquiries[idx],
        fromDestination,
        toDestination,
        departureDate,
        travelClass,
        message
      };
      res.json(inMemoryInquiries[idx]);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating inquiry', error: error.message });
  }
});

// 5. Newsletter
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email address is required' });
    }

    if (isDbConnected) {
      const existing = await Newsletter.findOne({ email });
      if (existing) {
        return res.status(400).json({ message: 'You have already subscribed to our newsletter' });
      }
      const newSubscriber = new Newsletter({ email });
      await newSubscriber.save();
      res.status(200).json({ message: 'Subscribed successfully!' });
    } else {
      const existing = inMemoryNewsletter.find(n => n.email === email);
      if (existing) {
        return res.status(400).json({ message: 'You have already subscribed to our newsletter' });
      }
      inMemoryNewsletter.push({ email, createdAt: new Date() });
      res.status(200).json({ message: 'Subscribed successfully!' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error subscribing to newsletter', error: error.message });
  }
});

// Start Server
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Express server is running on port ${PORT}`);
  });
}

export default app;
