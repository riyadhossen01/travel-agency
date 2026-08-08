import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);
import Package from './models/Package.js';
import Destination from './models/Destination.js';

dotenv.config();

const packages = [
  {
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

const destinations = [
  {
    name: 'Canada',
    image: '/assets/images/destinations/canada.png',
    toursCount: 12,
    description: 'Rocky Mountains, alpine lakes, and vibrant metropolitan cities.'
  },
  {
    name: 'Jamaica',
    image: '/assets/images/destinations/jamaica.png',
    toursCount: 8,
    description: 'White sand beaches, pristine rainforests, and rich musical heritage.'
  },
  {
    name: 'United States',
    image: '/assets/images/destinations/usa.png',
    toursCount: 15,
    description: 'Iconic skyscrapers, Broadway shows, and sprawling national parks.'
  },
  {
    name: 'Jordan',
    image: '/assets/images/destinations/jordan.png',
    toursCount: 6,
    description: 'The ancient rose-red city of Petra and desert camping under the stars.'
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wizfair';
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log('Connected to database. Seeding data...');

    await Package.deleteMany({});
    console.log('Cleared Package collection.');
    await Package.insertMany(packages);
    console.log('Seeded Package collection.');

    await Destination.deleteMany({});
    console.log('Cleared Destination collection.');
    await Destination.insertMany(destinations);
    console.log('Seeded Destination collection.');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
