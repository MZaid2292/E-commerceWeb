// This script seeds the database with sample products
// Run with: node seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const sampleProducts = [
  {
    title: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality',
    price: 22400,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    category: 'Electronics'
  },
  {
    title: 'USB-C Cable',
    description: 'Durable 2-meter USB-C charging and data cable with fast charging support',
    price: 3640,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
    category: 'Electronics'
  },
  {
    title: 'T-Shirt',
    description: 'Comfortable cotton t-shirt available in multiple colors and sizes',
    price: 5600,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    category: 'Clothing'
  },
  {
    title: 'Jeans',
    description: 'Classic blue denim jeans with perfect fit for any occasion',
    price: 14000,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
    category: 'Clothing'
  },
  {
    title: 'JavaScript Book',
    description: 'Complete guide to JavaScript programming for beginners and professionals',
    price: 9800,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop',
    category: 'Books'
  },
  {
    title: 'Python Guide',
    description: 'Learn Python from beginner to advanced level with practical examples',
    price: 11200,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=300&fit=crop',
    category: 'Books'
  },
  {
    title: 'Table Lamp',
    description: 'Modern LED table lamp with adjustable brightness and elegant design',
    price: 12600,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    category: 'Home'
  },
  {
    title: 'Coffee Maker',
    description: 'Automatic coffee maker with programmable timer and multiple brew options',
    price: 25200,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop',
    category: 'Home'
  },
  {
    title: 'Running Shoes',
    description: 'Lightweight running shoes with advanced cushioning and breathable material',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
    category: 'Sports'
  },
  {
    title: 'Yoga Mat',
    description: 'Non-slip yoga mat perfect for workouts with excellent grip and comfort',
    price: 7000,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop0f2fcb009e0b?w=300&h=300&fit=crop',
    category: 'Sports'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products added successfully!');

    // Disconnect
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
