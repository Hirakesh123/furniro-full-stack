const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Blog = require('./models/Blog');

dotenv.config();

const connectDB = require('./config/db');
connectDB();

const products = [
  {
    name: 'Syltherine',
    description: 'Stylish cafe chair with premium upholstery and solid wood legs. Perfect for modern dining spaces.',
    price: 2500000,
    comparePrice: 3500000,
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=500',
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500'
    ],
    category: 'Chair',
    tags: ['Chair', 'Home', 'Shop'],
    sku: 'SYL-001',
    rating: 4.5,
    numReviews: 5,
    countInStock: 10,
    sizes: [{ name: 'Standard', priceAdjustment: 0 }],
    colors: [
      { name: 'Grey', hex: '#9CA3AF' },
      { name: 'Black', hex: '#1F2937' },
      { name: 'Brown', hex: '#92400E' }
    ],
    material: 'Solid Wood',
    dimensions: { width: 50, height: 85, depth: 55, weight: 8 },
    features: ['Premium upholstery', 'Solid wood legs', 'Ergonomic design'],
    isNew: false,
    isFeatured: true,
    discount: 30
  },
  {
    name: 'Leviosa',
    description: 'Stylish cafe chair with minimalist design. Comfortable seating for everyday use.',
    price: 2500000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500'
    ],
    category: 'Chair',
    tags: ['Chair', 'Home', 'Shop'],
    sku: 'LEV-002',
    rating: 4.2,
    numReviews: 3,
    countInStock: 15,
    sizes: [{ name: 'Standard', priceAdjustment: 0 }],
    colors: [
      { name: 'White', hex: '#F3F4F6' },
      { name: 'Beige', hex: '#D4C5B0' }
    ],
    material: 'Fabric + Cotton',
    dimensions: { width: 48, height: 82, depth: 52, weight: 7 },
    features: ['Minimalist design', 'Comfortable seating', 'Easy to clean'],
    isNew: false,
    isFeatured: true,
    discount: 0
  },
  {
    name: 'Lolito',
    description: 'Luxury big sofa with premium fabric. Spacious and comfortable for the whole family.',
    price: 7000000,
    comparePrice: 14000000,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
      'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=500'
    ],
    category: 'Sofa',
    tags: ['Sofa', 'Home', 'Shop'],
    sku: 'LOL-003',
    rating: 4.8,
    numReviews: 8,
    countInStock: 5,
    sizes: [
      { name: '3-Seater', priceAdjustment: 0 },
      { name: 'L-Shape', priceAdjustment: 2000000 }
    ],
    colors: [
      { name: 'Bright Grey', hex: '#E5E7EB' },
      { name: 'Lion', hex: '#C19A6B' }
    ],
    material: 'Fabric + Cotton',
    dimensions: { width: 220, height: 85, depth: 95, weight: 45 },
    features: ['Premium fabric', 'High-density foam', 'Solid wood frame'],
    isNew: false,
    isFeatured: true,
    discount: 50
  },
  {
    name: 'Respira',
    description: 'Outdoor bar table and stool set. Perfect for balcony and garden spaces.',
    price: 500000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=500',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500'
    ],
    category: 'Table',
    tags: ['Table', 'Outdoor', 'Shop'],
    sku: 'RES-004',
    rating: 4.0,
    numReviews: 2,
    countInStock: 20,
    sizes: [{ name: 'Standard', priceAdjustment: 0 }],
    colors: [
      { name: 'Natural', hex: '#D4C5B0' },
      { name: 'Dark', hex: '#4B5563' }
    ],
    material: 'Solid Wood',
    dimensions: { width: 60, height: 105, depth: 60, weight: 12 },
    features: ['Weather resistant', 'Compact design', 'Easy assembly'],
    isNew: true,
    isFeatured: true,
    discount: 0
  },
  {
    name: 'Grifo',
    description: 'Modern floor lamp with adjustable height. Perfect for reading corners.',
    price: 1500000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500'
    ],
    category: 'Lamp',
    tags: ['Lamp', 'Home', 'Shop'],
    sku: 'GRI-005',
    rating: 4.3,
    numReviews: 4,
    countInStock: 8,
    sizes: [{ name: 'Standard', priceAdjustment: 0 }],
    colors: [
      { name: 'Black', hex: '#1F2937' },
      { name: 'Gold', hex: '#D4AF37' }
    ],
    material: 'Metal',
    dimensions: { width: 30, height: 160, depth: 30, weight: 5 },
    features: ['Adjustable height', 'LED compatible', 'Stable base'],
    isNew: false,
    isFeatured: true,
    discount: 0
  },
  {
    name: 'Muggo',
    description: 'Small decorative mug set. Handcrafted ceramic with unique glaze.',
    price: 150000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1572119865084-43c285814d63?w=500',
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500'
    ],
    category: 'Decor',
    tags: ['Decor', 'Home', 'Shop'],
    sku: 'MUG-006',
    rating: 4.6,
    numReviews: 6,
    countInStock: 50,
    sizes: [{ name: 'Standard', priceAdjustment: 0 }],
    colors: [
      { name: 'White', hex: '#F9FAFB' },
      { name: 'Blue', hex: '#3B82F6' }
    ],
    material: 'Ceramic',
    dimensions: { width: 10, height: 12, depth: 10, weight: 0.5 },
    features: ['Handcrafted', 'Microwave safe', 'Unique glaze'],
    isNew: true,
    isFeatured: true,
    discount: 0
  },
  {
    name: 'Pingky',
    description: 'Cute bed set with premium cotton sheets. Comfortable and breathable.',
    price: 7000000,
    comparePrice: 14000000,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500',
      'https://images.unsplash.com/photo-1522771753035-a0a1f66cd459?w=500'
    ],
    category: 'Bed',
    tags: ['Bed', 'Home', 'Shop'],
    sku: 'PIN-007',
    rating: 4.7,
    numReviews: 7,
    countInStock: 3,
    sizes: [
      { name: 'Queen', priceAdjustment: 0 },
      { name: 'King', priceAdjustment: 1500000 }
    ],
    colors: [
      { name: 'White', hex: '#F9FAFB' },
      { name: 'Grey', hex: '#6B7280' }
    ],
    material: 'Cotton',
    dimensions: { width: 200, height: 35, depth: 200, weight: 25 },
    features: ['Premium cotton', 'Breathable fabric', 'Hypoallergenic'],
    isNew: false,
    isFeatured: true,
    discount: 50
  },
  {
    name: 'Potty',
    description: 'Minimalist flower pot. Perfect for indoor plants and succulents.',
    price: 500000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
      'https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=500'
    ],
    category: 'Decor',
    tags: ['Decor', 'Home', 'Shop'],
    sku: 'POT-008',
    rating: 4.4,
    numReviews: 3,
    countInStock: 30,
    sizes: [{ name: 'Standard', priceAdjustment: 0 }],
    colors: [
      { name: 'White', hex: '#F9FAFB' },
      { name: 'Terracotta', hex: '#C65D3B' }
    ],
    material: 'Ceramic',
    dimensions: { width: 20, height: 25, depth: 20, weight: 2 },
    features: ['Drainage hole', 'Minimalist design', 'Indoor use'],
    isNew: true,
    isFeatured: true,
    discount: 0
  },
  {
    name: 'Asgaard Sofa',
    description: 'Premium sectional sofa with solid wood frame. L-shaped design perfect for living rooms.',
    price: 250000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
      'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=500',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=500'
    ],
    category: 'Sofa',
    tags: ['Sofa', 'Chair', 'Home', 'Shop'],
    sku: 'SS001',
    rating: 4.7,
    numReviews: 204,
    countInStock: 8,
    sizes: [
      { name: 'L', priceAdjustment: 0 },
      { name: 'XL', priceAdjustment: 50000 },
      { name: 'XS', priceAdjustment: -30000 }
    ],
    colors: [
      { name: 'Blue', hex: '#3B82F6' },
      { name: 'Black', hex: '#1F2937' },
      { name: 'Gold', hex: '#D4AF37' }
    ],
    material: 'Solid Wood',
    dimensions: { width: 265.32, height: 76, depth: 167.76, weight: 45 },
    features: ['L-shaped', 'Sectional', 'Premium fabric', 'Solid wood frame'],
    isNew: false,
    isFeatured: true,
    discount: 0
  },
  {
    name: 'Outdoor Sofa Set',
    description: 'Complete outdoor sofa set with three seater and two single seats. Weather resistant.',
    price: 224000,
    comparePrice: 0,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'
    ],
    category: 'Sofa',
    tags: ['Sofa', 'Outdoor', 'Shop'],
    sku: 'DTUBLIGRBL568',
    rating: 4.2,
    numReviews: 145,
    countInStock: 5,
    sizes: [
      { name: '3+2 Set', priceAdjustment: 0 }
    ],
    colors: [
      { name: 'Bright Grey', hex: '#E5E7EB' },
      { name: 'Lion', hex: '#C19A6B' }
    ],
    material: 'Solid Wood',
    dimensions: { width: 265.32, height: 76, depth: 167.76, weight: 65 },
    features: ['Weather resistant', 'Complete set', 'Easy maintenance'],
    isNew: false,
    isFeatured: false,
    discount: 0
  }
];

const blogs = [
  {
    title: 'Going all-in with millennial design',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet. Libero enim sed faucibus turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras pulvinar mattis nunc sed blandit libero. Pellentesque elit ullamcorper dignissim cras tincidunt. Pharetra et ultrices neque ornare aenean euismod elementum.',
    excerpt: 'Explore the latest trends in millennial design and how to incorporate them into your home.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    author: 'Admin',
    category: 'Wood',
    tags: ['Design', 'Millennial', 'Trends']
  },
  {
    title: 'Exploring new ways of decorating',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet. Libero enim sed faucibus turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras pulvinar mattis nunc sed blandit libero. Pellentesque elit ullamcorper dignissim cras tincidunt. Pharetra et ultrices neque ornare aenean euismod elementum.',
    excerpt: 'Discover innovative decorating techniques that transform your living space.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=800',
    author: 'Admin',
    category: 'Handmade',
    tags: ['Decorating', 'Interior', 'DIY']
  },
  {
    title: 'Handmade pieces that took time to make',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet. Libero enim sed faucibus turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras pulvinar mattis nunc sed blandit libero. Pellentesque elit ullamcorper dignissim cras tincidunt. Pharetra et ultrices neque ornare aenean euismod elementum.',
    excerpt: 'Appreciate the craftsmanship behind handmade furniture pieces.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
    author: 'Admin',
    category: 'Wood',
    tags: ['Handmade', 'Craftsmanship', 'Artisan']
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Blog.deleteMany();

    await Product.insertMany(products);
    await Blog.insertMany(blogs);

    console.log('Data imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();
    await Blog.deleteMany();

    console.log('Data destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}