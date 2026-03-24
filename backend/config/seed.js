require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const connectDB = require('./db');
const User = require('../models/User');
const Product = require('../models/Product');

const products = [
  // Fruits
  { name: 'Fresh Bananas', description: 'Sweet and ripe Cavendish bananas', price: 40, originalPrice: 55, category: 'Fruits', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80', stock: 200, unit: '1 dozen', rating: 4.5, deliveryTime: '10 mins' },
  { name: 'Red Apples', description: 'Crisp and juicy Washington apples', price: 120, originalPrice: 150, category: 'Fruits', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80', stock: 150, unit: '1 kg', rating: 4.3, deliveryTime: '10 mins' },
  { name: 'Alphonso Mango', description: 'Premium Ratnagiri Alphonso mangoes', price: 250, originalPrice: 300, category: 'Fruits', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80', stock: 80, unit: '1 kg', rating: 4.9, deliveryTime: '10 mins' },
  { name: 'Watermelon', description: 'Fresh and juicy seedless watermelon', price: 80, originalPrice: 100, category: 'Fruits', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80', stock: 50, unit: '1 piece (~2kg)', rating: 4.6, deliveryTime: '15 mins' },
  { name: 'Green Grapes', description: 'Seedless Thompson green grapes', price: 90, originalPrice: 110, category: 'Fruits', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&q=80', stock: 100, unit: '500g', rating: 4.2, deliveryTime: '10 mins' },
  { name: 'Strawberries', description: 'Fresh farm strawberries', price: 120, originalPrice: 150, category: 'Fruits', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80', stock: 60, unit: '250g', rating: 4.7, deliveryTime: '10 mins' },

  // Vegetables
  { name: 'Tomatoes', description: 'Farm-fresh red tomatoes', price: 30, originalPrice: 45, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80', stock: 300, unit: '500g', rating: 4.4, deliveryTime: '10 mins' },
  { name: 'Onions', description: 'Fresh red onions', price: 25, originalPrice: 35, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400&q=80', stock: 400, unit: '1 kg', rating: 4.1, deliveryTime: '10 mins' },
  { name: 'Baby Spinach', description: 'Tender organic baby spinach leaves', price: 35, originalPrice: 50, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80', stock: 100, unit: '200g', rating: 4.5, deliveryTime: '10 mins' },
  { name: 'Carrots', description: 'Crunchy orange carrots', price: 35, originalPrice: 50, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80', stock: 200, unit: '500g', rating: 4.5, deliveryTime: '10 mins' },
  { name: 'Broccoli', description: 'Fresh green broccoli florets', price: 60, originalPrice: 80, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80', stock: 80, unit: '1 piece', rating: 4.4, deliveryTime: '10 mins' },
  { name: 'Bell Peppers', description: 'Colourful mixed bell peppers', price: 70, originalPrice: 90, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&q=80', stock: 120, unit: '3 pieces', rating: 4.3, deliveryTime: '10 mins' },

  // Dairy
  { name: 'Full Cream Milk', description: 'Fresh pasteurised full cream milk', price: 65, originalPrice: 72, category: 'Dairy', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80', stock: 500, unit: '1 litre', rating: 4.7, deliveryTime: '10 mins' },
  { name: 'Paneer', description: 'Soft and fresh cottage cheese', price: 90, originalPrice: 110, category: 'Dairy', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', stock: 150, unit: '200g', rating: 4.6, deliveryTime: '10 mins' },
  { name: 'Greek Yogurt', description: 'Thick and creamy Greek yogurt', price: 75, originalPrice: 90, category: 'Dairy', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80', stock: 200, unit: '400g', rating: 4.5, deliveryTime: '10 mins' },
  { name: 'Salted Butter', description: 'Creamy Amul salted butter', price: 55, originalPrice: 65, category: 'Dairy', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80', stock: 100, unit: '100g', rating: 4.3, deliveryTime: '10 mins' },
  { name: 'Cheddar Cheese', description: 'Aged sharp cheddar cheese slices', price: 180, originalPrice: 220, category: 'Dairy', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80', stock: 80, unit: '200g', rating: 4.4, deliveryTime: '10 mins' },

  // Bakery
  { name: 'Whole Wheat Bread', description: 'Soft whole wheat sandwich bread', price: 45, originalPrice: 55, category: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80', stock: 100, unit: '400g loaf', rating: 4.2, deliveryTime: '10 mins' },
  { name: 'Butter Croissant', description: 'Flaky golden butter croissants', price: 60, originalPrice: 75, category: 'Bakery', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80', stock: 60, unit: '2 pieces', rating: 4.6, deliveryTime: '15 mins' },
  { name: 'Blueberry Muffin', description: 'Moist muffins loaded with blueberries', price: 80, originalPrice: 100, category: 'Bakery', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80', stock: 50, unit: '2 pieces', rating: 4.5, deliveryTime: '15 mins' },

  // Beverages
  { name: 'Orange Juice', description: 'Cold-pressed 100% orange juice', price: 99, originalPrice: 120, category: 'Beverages', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80', stock: 200, unit: '1 litre', rating: 4.4, deliveryTime: '10 mins' },
  { name: 'Green Tea', description: 'Premium Darjeeling green tea bags', price: 150, originalPrice: 180, category: 'Beverages', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80', stock: 150, unit: '25 bags', rating: 4.6, deliveryTime: '10 mins' },
  { name: 'Cold Brew Coffee', description: 'Smooth and bold cold brew coffee', price: 199, originalPrice: 250, category: 'Beverages', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80', stock: 80, unit: '250ml', rating: 4.7, deliveryTime: '10 mins' },

  // Snacks
  { name: 'Lays Classic Salted', description: 'Crispy potato chips lightly salted', price: 20, originalPrice: 20, category: 'Snacks', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80', stock: 300, unit: '26g', rating: 4.3, deliveryTime: '10 mins' },
  { name: 'Dark Chocolate 70%', description: 'Rich 70% cocoa dark chocolate bar', price: 120, originalPrice: 150, category: 'Snacks', image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&q=80', stock: 100, unit: '100g', rating: 4.7, deliveryTime: '10 mins' },
  { name: 'Mixed Nuts', description: 'Premium roasted mixed nuts', price: 250, originalPrice: 300, category: 'Snacks', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80', stock: 80, unit: '200g', rating: 4.5, deliveryTime: '10 mins' },

  // Meat
  { name: 'Chicken Breast', description: 'Boneless skinless chicken breast', price: 280, originalPrice: 320, category: 'Meat', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80', stock: 80, unit: '500g', rating: 4.5, deliveryTime: '20 mins' },
  { name: 'Salmon Fillet', description: 'Fresh Atlantic salmon fillet', price: 450, originalPrice: 520, category: 'Meat', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80', stock: 40, unit: '300g', rating: 4.6, deliveryTime: '20 mins' },

  // Household
  { name: 'Dish Wash Liquid', description: 'Grease-cutting dish wash liquid', price: 89, originalPrice: 110, category: 'Household', image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&q=80', stock: 150, unit: '500ml', rating: 4.3, deliveryTime: '10 mins' },
  { name: 'Laundry Detergent', description: 'Powerful stain-removing detergent', price: 199, originalPrice: 240, category: 'Household', image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&q=80', stock: 100, unit: '1 kg', rating: 4.4, deliveryTime: '10 mins' },
];

const seed = async () => {
  await connectDB();

  // Clear existing data
  await Product.deleteMany({});
  await User.deleteMany({ email: 'admin@freshcart.com' });

  // Insert products
  await Product.insertMany(products);
  console.log(`${products.length} products seeded`);

  // Create admin user — let the pre('save') hook handle hashing
  await User.create({
    name: 'Admin User',
    email: 'admin@freshcart.com',
    password: 'admin123',
    role: 'admin',
    walletBalance: 0,
  });
  console.log('Admin user created: admin@freshcart.com / admin123');

  mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
