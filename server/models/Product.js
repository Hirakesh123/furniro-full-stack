const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  comparePrice: {
    type: Number,
    default: 0
  },
  images: [{
    type: String,
    required: true
  }],
  category: {
    type: String,
    required: true,
    enum: ['Sofa', 'Chair', 'Table', 'Bed', 'Lamp', 'Storage', 'Decor']
  },
  subcategory: {
    type: String,
    default: ''
  },
  tags: [{
    type: String
  }],
  sku: {
    type: String,
    required: true,
    unique: true
  },
  rating: {
    type: Number,
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [reviewSchema],
  countInStock: {
    type: Number,
    required: true,
    default: 0
  },
  sizes: [{
    name: String,
    priceAdjustment: { type: Number, default: 0 }
  }],
  colors: [{
    name: String,
    hex: String,
    image: String
  }],
  material: {
    type: String,
    default: ''
  },
  dimensions: {
    width: Number,
    height: Number,
    depth: Number,
    weight: Number
  },
  features: [{
    type: String
  }],
  isNew: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  discount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);