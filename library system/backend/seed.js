import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const seedProducts = [
  {
    name: 'Wireless Headphones',
    description: 'High-quality Bluetooth headphones with noise cancellation',
    price: 79.99,
    category: 'Electronics',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.5,
    reviews: 120,
  },
  {
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand for better posture',
    price: 49.99,
    category: 'Electronics',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    rating: 4.8,
    reviews: 85,
  },
  {
    name: 'USB-C Cable',
    description: 'Fast charging USB-C cable, 6 feet length',
    price: 12.99,
    category: 'Electronics',
    stock: 200,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    rating: 4.3,
    reviews: 340,
  },
  {
    name: 'Cooking Book',
    description: 'Modern recipes and cooking techniques from world chefs',
    price: 29.99,
    category: 'Books',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=400&fit=crop',
    rating: 4.6,
    reviews: 65,
  },
  {
    name: 'Programming in JavaScript',
    description: 'Complete guide to JavaScript from basics to advanced',
    price: 39.99,
    category: 'Books',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 210,
  },
  {
    name: 'Cotton T-Shirt',
    description: '100% organic cotton comfortable t-shirt',
    price: 19.99,
    category: 'Clothing',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    rating: 4.4,
    reviews: 180,
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap',
    price: 35.99,
    category: 'Sports',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    rating: 4.5,
    reviews: 95,
  },
  {
    name: 'Home Pillow',
    description: 'Memory foam pillow for perfect neck support',
    price: 44.99,
    category: 'Home',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1584622281867-8fc18f4be5f0?w=400&h=400&fit=crop',
    rating: 4.6,
    reviews: 140,
  },
  {
    name: 'Classic Fountain Pen',
    description: 'Elegant fountain pen with refillable ink cartridge',
    price: 24.99,
    category: 'Stationery',
    stock: 90,
    image: 'https://images.unsplash.com/photo-1512723321365-5b7dcdeb4d05?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 72,
  },
  {
    name: 'Ceramic Coffee Mug',
    description: 'Large ceramic mug with comfortable grip',
    price: 14.99,
    category: 'Kitchen',
    stock: 120,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=400&fit=crop',
    rating: 4.5,
    reviews: 130,
  },
  {
    name: 'Travel Backpack',
    description: 'Durable backpack with separate laptop compartment',
    price: 59.99,
    category: 'Travel',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop',
    rating: 4.8,
    reviews: 98,
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable wireless speaker with deep bass',
    price: 59.99,
    category: 'Electronics',
    stock: 70,
    image: 'https://images.unsplash.com/photo-1495433324511-bf8e92934d90?w=400&h=400&fit=crop',
    rating: 4.6,
    reviews: 150,
  },
  {
    name: 'Desk Planner Notebook',
    description: 'Weekly planner notebook for productivity and notes',
    price: 17.99,
    category: 'Stationery',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=400&fit=crop',
    rating: 4.4,
    reviews: 88,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await Product.deleteMany({});
    const inserted = await Product.insertMany(seedProducts);
    console.log(`${inserted.length} products seeded successfully!`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
