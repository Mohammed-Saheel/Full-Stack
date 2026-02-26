const mongoose = require('mongoose');
const Product = require('./models/Product');

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/nawrang';

const bakeryItems = [
  {
    name: 'Classic Croissant',
    price: 4.99,
    category: 'Pastries',
    description: 'Buttery, flaky croissant with layers of golden perfection. Perfect for breakfast.',
    imageUrl: 'https://images.unsplash.com/photo-1585518419759-47510b16d62f?w=400&h=300&fit=crop'
  },
  {
    name: 'Chocolate Eclair',
    price: 5.99,
    category: 'Pastries',
    description: 'Choux pastry filled with vanilla cream and topped with rich chocolate glaze.',
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop'
  },
  {
    name: 'Sourdough Bread',
    price: 6.99,
    category: 'Bread',
    description: 'Artisan sourdough with a crispy crust and tangy, complex flavor. Traditional recipe.',
    imageUrl: 'https://images.unsplash.com/photo-1586985289688-cacf913ecc38?w=400&h=300&fit=crop'
  },
  {
    name: 'Strawberry Tart',
    price: 7.99,
    category: 'Desserts',
    description: 'Fresh strawberries on creamy custard filling in a crispy pastry shell.',
    imageUrl: 'https://images.unsplash.com/photo-1569718212f34fb047b4f5f9d96e4a2a?w=400&h=300&fit=crop'
  },
  {
    name: 'Whole Wheat Bread',
    price: 5.49,
    category: 'Bread',
    description: 'Hearty whole wheat bread packed with nutrition and nutty flavor.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop'
  },
  {
    name: 'Blueberry Muffin',
    price: 4.49,
    category: 'Muffins',
    description: 'Tender muffin bursting with fresh blueberries and topped with cinnamon sugar.',
    imageUrl: 'https://images.unsplash.com/photo-1607920591413-264ec2b0ae23?w=400&h=300&fit=crop'
  },
  {
    name: 'Chocolate Cake',
    price: 8.99,
    category: 'Cakes',
    description: 'Decadent triple-layer chocolate cake with chocolate frosting and ganache.',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
  },
  {
    name: 'Vanilla Donut',
    price: 3.99,
    category: 'Donuts',
    description: 'Soft, fluffy donut glazed with smooth vanilla icing.',
    imageUrl: 'https://images.unsplash.com/photo-1613264237344-403e5eae0d69?w=400&h=300&fit=crop'
  },
  {
    name: 'Cinnamon Roll',
    price: 5.49,
    category: 'Pastries',
    description: 'Warm, soft roll with cinnamon sugar swirl and cream cheese frosting.',
    imageUrl: 'https://images.unsplash.com/photo-1582512314121-18e69f5cf8f3?w=400&h=300&fit=crop'
  },
  {
    name: 'Baguette',
    price: 4.99,
    category: 'Bread',
    description: 'Crispy French-style baguette with a tender interior. Perfect for sandwiches.',
    imageUrl: 'https://images.unsplash.com/photo-1585518419759-47510b16d62f?w=400&h=300&fit=crop'
  },
  {
    name: 'Carrot Cake',
    price: 7.99,
    category: 'Cakes',
    description: 'Moist carrot cake with cream cheese frosting and walnuts.',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
  },
  {
    name: 'Almond Croissant',
    price: 5.99,
    category: 'Pastries',
    description: 'Croissant layered with almond cream and topped with sliced almonds.',
    imageUrl: 'https://images.unsplash.com/photo-1585518419759-47510b16d62f?w=400&h=300&fit=crop'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const result = await Product.insertMany(bakeryItems);
    console.log(`✅ Added ${result.length} bakery items successfully!`);
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedDatabase();
