// server/controllers/cartController.js
const Cart = require('../models/Cart');
const Product = require('../models/Product'); // ✅ Added Product model import

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    console.log('🛒 Fetching cart for user:', req.user._id);
    
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product')
      .populate('user', 'name email');

    if (!cart) {
      console.log('🆕 No cart found, returning empty cart');
      return res.json({
        user: req.user._id,
        items: [],
        totalItems: 0,
        totalPrice: 0
      });
    }

    console.log('✅ Cart fetched:', cart.items.length, 'items');
    res.json(cart);
  } catch (error) {
    console.error('❌ Error getting cart:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching cart',
      error: error.message 
    });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, size, color } = req.body;
    
    console.log('🛒 Adding to cart:', { productId, quantity, size, color, userId: req.user._id });

    // Validate productId
    if (!productId) {
      console.log('❌ Product ID is required');
      return res.status(400).json({ 
        success: false,
        message: 'Product ID is required' 
      });
    }

    // ✅ Check if product exists using the imported Product model
    const product = await Product.findById(productId);
    if (!product) {
      console.log('❌ Product not found:', productId);
      return res.status(404).json({ 
        success: false,
        message: 'Product not found' 
      });
    }

    console.log('✅ Product found:', product.name);

    // Check stock
    if (product.stockCount < quantity) {
      console.log('❌ Insufficient stock:', { available: product.stockCount, requested: quantity });
      return res.status(400).json({ 
        success: false,
        message: `Only ${product.stockCount} items available` 
      });
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
      console.log('🆕 Creating new cart for user:', req.user._id);
      cart = new Cart({
        user: req.user._id,
        items: []
      });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => {
        const match = item.product.toString() === productId;
        if (size) {
          return match && item.size === size;
        }
        if (color) {
          return match && item.color === color;
        }
        return match;
      }
    );

    if (existingItemIndex > -1) {
      // Update quantity
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;
      console.log('🔄 Updating existing item:', { oldQuantity: cart.items[existingItemIndex].quantity, newQuantity });
      
      // Check stock for updated quantity
      if (product.stockCount < newQuantity) {
        return res.status(400).json({ 
          success: false,
          message: `Only ${product.stockCount} items available` 
        });
      }
      
      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      // Add new item
      console.log('➕ Adding new item to cart');
      cart.items.push({
        product: productId,
        quantity: quantity,
        size: size || null,
        color: color || null
      });
    }

    // Calculate totals
    cart.totalItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    
    // Populate products to calculate total price
    await cart.populate('items.product');
    
    cart.totalPrice = cart.items.reduce(
      (acc, item) => acc + (item.product.price * item.quantity),
      0
    );

    console.log('💾 Saving cart...');
    await cart.save();
    console.log('✅ Cart saved successfully');
    
    // Return populated cart
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.product')
      .populate('user', 'name email');

    res.status(200).json(populatedCart);
  } catch (error) {
    console.error('❌ Error adding to cart:', error);
    console.error('❌ Error stack:', error.stack);
    
    res.status(500).json({ 
      success: false,
      message: 'Error adding item to cart',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { itemId } = req.params;

    console.log('🔄 Updating cart item:', { itemId, quantity });

    if (!quantity || quantity < 1) {
      return res.status(400).json({ 
        success: false,
        message: 'Quantity must be at least 1' 
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
      return res.status(404).json({ 
        success: false,
        message: 'Cart not found' 
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item._id.toString() === itemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ 
        success: false,
        message: 'Item not found in cart' 
      });
    }

    // Check stock
    const product = await Product.findById(cart.items[itemIndex].product);
    if (product && product.stockCount < quantity) {
      return res.status(400).json({ 
        success: false,
        message: `Only ${product.stockCount} items available` 
      });
    }

    cart.items[itemIndex].quantity = quantity;

    // Recalculate totals
    cart.totalItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    await cart.populate('items.product');
    cart.totalPrice = cart.items.reduce(
      (acc, item) => acc + (item.product.price * item.quantity),
      0
    );

    await cart.save();
    
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.product')
      .populate('user', 'name email');

    res.json(populatedCart);
  } catch (error) {
    console.error('❌ Error updating cart:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error updating cart item',
      error: error.message 
    });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;

    console.log('🗑️ Removing from cart:', itemId);

    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
      return res.status(404).json({ 
        success: false,
        message: 'Cart not found' 
      });
    }

    cart.items = cart.items.filter(
      (item) => item._id.toString() !== itemId
    );

    // Recalculate totals
    cart.totalItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    await cart.populate('items.product');
    cart.totalPrice = cart.items.reduce(
      (acc, item) => acc + (item.product.price * item.quantity),
      0
    );

    await cart.save();
    
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.product')
      .populate('user', 'name email');

    res.json(populatedCart);
  } catch (error) {
    console.error('❌ Error removing from cart:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error removing item from cart',
      error: error.message 
    });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
  try {
    console.log('🗑️ Clearing cart for user:', req.user._id);

    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
      return res.status(404).json({ 
        success: false,
        message: 'Cart not found' 
      });
    }

    cart.items = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;

    await cart.save();
    
    res.json({ 
      success: true,
      message: 'Cart cleared successfully', 
      cart: {
        user: req.user._id,
        items: [],
        totalItems: 0,
        totalPrice: 0
      }
    });
  } catch (error) {
    console.error('❌ Error clearing cart:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error clearing cart',
      error: error.message 
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};