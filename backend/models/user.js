const mongoose = require('mongoose');
const Schema = mongoose.Schema; // Using Schema for consistency, though mongoose.Schema works too

// Define the schema for individual items in the cart
const cartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product', // References the 'Product' model
    required: true,
  },
  quantity: {
    type: Number,
    default: 1,
    min: 1, // Quantity must be at least 1
  },
});

// Define the schema for an individual order
const orderSchema = new mongoose.Schema({
  items: [cartItemSchema], // An array of cart items within an order
  total: {
    type: Number,
    required: true, // Total will be calculated before saving the order
  },
  orderedAt: {
    type: Date,
    default: Date.now, // Timestamp for when the order was placed
  },
});

// Define the main User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3, // Ensures the name has a minimum length of 3 characters
  },
  email: {
    type: String,
    required: true,
    unique: true, // Ensures email addresses are unique
    trim: true,
    lowercase: true, // Stores email in lowercase for consistency
  },
  password: {
    type: String,
    required: true,
  },
  cart: [cartItemSchema], // An array of cart items for the user's current cart
  orders: [orderSchema], // An array of orders placed by the user
}, {
  timestamps: true, // Automatically adds `createdAt` and `updatedAt` fields
});

// Export the User model
module.exports = mongoose.model('User', userSchema);
