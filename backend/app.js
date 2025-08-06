const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Models
const Product = require('./models/product');
const User = require('./models/user'); // ✅ Capital "U" to match usage

// Middleware
app.use(cors( {
  origin: 'http://localhost:5173', // ✅ Adjust to your frontend URL
  // credentials: true // ✅ Allow cookies if needed
  //  methods: ['GET', 'POST', 'PUT', 'DELETE'] // ✅ Allow specific methods
  // optionsSuccessStatus: 200 // ✅ For legacy browsers
  // allowedHeaders: ['Content-Type', 'Authorization'] // ✅ Allow specific headers
}));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authorization token missing or malformed' });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, 'shhh'); // Replace 'shhh' with process.env.JWT_SECRET ideally
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    req.user = user; // attach user object to request
    next();
  } catch (err) {
    console.error('Auth Middleware Error:', err.message);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};


app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // ✅ serve static images

const PORT = process.env.PORT || 3000;

// Multer Storage Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // ✅ Ensure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/Nike')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Simple owner auth middleware
const isOwner = (req, res, next) => {
  const ownerToken = req.headers.authorization;
  if (ownerToken === 'Bearer owner-secret-key') {
    next();
  } else {
    return res.status(403).json({ error: 'Access denied. Owner only.' });
  }
};

// Routes
app.get('/', (req, res) => {
  res.send('👟 Welcome to the Nike API');
});


// 🔐 LOGIN
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ error: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      'shhh' // 🔐 Should be in .env
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        cart: user.cart,
        orders: user.orders
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// 📝 REGISTER
app.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(409).json({ error: 'Email already in use' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      cart: [],
      orders: []
    });

    await newUser.save();

    const token = jwt.sign(
      { userId: newUser._id, email: newUser.email },
      'shhh'
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// 🛍️ GET ALL PRODUCTS
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', details: err.message });
  }
});

// ➕ ADD PRODUCT (Owner only)
app.post('/products', isOwner, upload.single('image'), async (req, res) => {
  try {
    const { name, price } = req.body;
    const imagePath = `/uploads/${req.file.filename}`;

    const newProduct = new Product({ name, price, image: imagePath });
    await newProduct.save();

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: 'Upload failed', details: err.message });
  }
});

app.get('/cart',auth, async (req, res) => {
  try {
    await req.user.populate('cart.productId');
    res.json(req.user.cart);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load cart', details: err.message });
  }
});


app.post('/add-to-cart', auth, async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;

    const existingItem = user.cart.find(item => item.productId.toString() === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cart.push({ productId, quantity: 1 });
    }

    await user.save();

    const updatedUser = await User.findById(user._id); // ✅ Correct usage

    res.status(200).json({ user: updatedUser });
  } catch (err) {
    console.error('Add to cart failed:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.delete('/remove-from-cart/:productId', auth, async (req, res) => {
  try {
    const { productId } = req.params;
    const user = req.user;

    // Filter out the item
    user.cart = user.cart.filter(item => item.productId.toString() !== productId);

    await user.save();
    res.status(200).json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove item', details: err.message });
  }
});

app.post('/place-order', auth, async (req, res) => {
  try {
    const user = req.user;

    if (user.cart.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const order = {
      items: user.cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity
      })),
      placedAt: new Date(),
      total: 0, // optional: you can calculate total
    };

    await user.populate('cart.productId');

    order.total = user.cart.reduce((sum, item) => {
      return sum + item.quantity * item.productId.price;
    }, 0);

    user.orders.push(order);
    user.cart = []; // clear cart
    await user.save();

    res.status(201).json({ message: 'Order placed successfully' });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Failed to place order', details: err.message });
  }
});

// 📄 Get user orders
app.get('/orders', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('orders.items.productId');
    res.status(200).json(user.orders);
  } catch (err) {
    console.error('Fetch orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
