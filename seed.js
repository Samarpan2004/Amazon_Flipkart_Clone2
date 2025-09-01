const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const bcrypt = require('bcryptjs');

dotenv.config();

const names = ["iPhone 14 Pro", "Samsung Galaxy S23", "OnePlus 11", "Xiaomi Redmi Note 12", "Pixel 7", "MacBook Air M2", "Dell XPS 13", "HP Pavilion 15", "Asus ROG Laptop", "Lenovo IdeaPad", "Sony WH-1000XM5", "Bose QC45", "JBL Flip 6", "Amazon Echo Dot", "Google Nest Mini", "Levi's Jeans", "Nike Air Max", "Adidas Running Shoes", "Puma T-Shirt", "Zara Jacket", "Harry Potter Box Set", "Atomic Habits", "The Alchemist", "Lord of the Rings", "Data Structures in JS", "Instant Pot Duo", "Philips Mixer", "Prestige Pressure Cooker", "Kettle", "Air Fryer", "Lego Star Wars Set", "Barbie Dreamhouse", "Hot Wheels Track", "Puzzle 1000pc", "RC Car", "Yoga Mat", "Dumbbell Set", "Cricket Bat", "Football", "Badminton Racket", "Maybelline Mascara", "L'Oreal Shampoo", "Face Wash", "Sunscreen", "Perfume Eau de Parfum", "Office Chair", "Standing Desk", "Monitor 24 inch", "Mechanical Keyboard", "Wireless Mouse"];
const categories = ["Mobiles", "Electronics", "Books", "Clothing", "Home", "Kitchen", "Toys", "Sports", "Beauty", "Computers"];

function randInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

const sampleProducts = [];
for(let i=0;i<50;i++){
  const name = names[i % names.length] + (i>=names.length?(' '+(i+1)):'');
  sampleProducts.push({ name: name, description: name + ' - high quality product.', price: randInt(299,120000), countInStock: randInt(0,50), category: categories[i % categories.length], images: ['https://via.placeholder.com/300'], rating: (Math.random()*1.5+3.5).toFixed(1) });
}

        async function seed(){
          await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true });
          console.log('Connected to Mongo for seeding');
          await User.deleteMany(); await Product.deleteMany(); await Order.deleteMany();
          const users = [
            { name: 'Admin', email: 'admin@example.com', password: await bcrypt.hash('password',10), role: 'admin' },
            { name: 'Sam', email: 'sam@example.com', password: await bcrypt.hash('password',10), role: 'customer' }
          ];
          await User.insertMany(users);
          await Product.insertMany(sampleProducts);
          console.log('Seeding done: users + 50 products');
          process.exit();
        }

seed().catch(err=>{ console.error(err); process.exit(1); });
