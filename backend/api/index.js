const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// In-memory storage for Vercel (serverless environment)
// Note: Data will reset on each cold start. For persistent storage, use a database like MongoDB Atlas.
let products = [
  {
    id: '1',
    title: 'Wireless Bluetooth Headphones',
    shortDescription: 'Premium noise-canceling headphones with 30-hour battery life',
    fullDescription: 'Experience crystal-clear audio with our premium wireless Bluetooth headphones. Features active noise cancellation, 30-hour battery life, comfortable over-ear design, and seamless connectivity with all your devices. Perfect for music lovers, gamers, and professionals who demand the best audio quality.',
    price: 199.99,
    priority: 'high',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Smart Fitness Watch',
    shortDescription: 'Advanced health tracking with GPS and heart rate monitor',
    fullDescription: 'Stay on top of your health and fitness goals with our advanced smartwatch. Features include GPS tracking, heart rate monitoring, sleep analysis, and water resistance up to 50 meters. Compatible with both iOS and Android devices. Track your workouts, receive notifications, and more.',
    price: 299.99,
    priority: 'medium',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Professional Camera Drone',
    shortDescription: '4K camera drone with obstacle avoidance and 45-min flight time',
    fullDescription: 'Capture stunning aerial footage with our professional-grade camera drone. Features a 4K HDR camera, 3-axis gimbal stabilization, intelligent obstacle avoidance, and an impressive 45-minute flight time. Perfect for photographers, videographers, and content creators looking to take their work to new heights.',
    price: 899.99,
    priority: 'high',
    imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Mechanical Gaming Keyboard',
    shortDescription: 'RGB backlit keyboard with Cherry MX switches',
    fullDescription: 'Dominate your games with our premium mechanical gaming keyboard. Features Cherry MX switches for tactile feedback, customizable RGB backlighting, programmable macro keys, and a durable aluminum frame. Anti-ghosting technology ensures every keystroke is registered accurately.',
    price: 149.99,
    priority: 'medium',
    imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Portable Power Station',
    shortDescription: '500Wh capacity with solar charging capability',
    fullDescription: 'Never run out of power with our portable power station. Features 500Wh capacity, multiple output ports (AC, USB-C, USB-A), solar charging compatibility, and a built-in LED flashlight. Perfect for camping, outdoor adventures, emergency backup, and remote work.',
    price: 449.99,
    priority: 'low',
    imageUrl: 'https://images.unsplash.com/photo-1609592424622-4a0c05c4c6c4?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Ultrawide Monitor 34"',
    shortDescription: 'Curved 4K display with 144Hz refresh rate',
    fullDescription: 'Immerse yourself in stunning visuals with our 34-inch ultrawide curved monitor. Features 4K resolution, 144Hz refresh rate, 1ms response time, HDR support, and AMD FreeSync Premium. Perfect for gaming, content creation, and productivity with its expansive screen real estate.',
    price: 699.99,
    priority: 'high',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800',
    createdAt: new Date().toISOString(),
  },
];

// GET all products
app.get('/api/products', (req, res) => {
  try {
    const sortedProducts = [...products].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    res.json(sortedProducts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  try {
    const product = products.find((p) => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error: error.message });
  }
});

// POST new product
app.post('/api/products', (req, res) => {
  try {
    const { title, shortDescription, fullDescription, price, priority, imageUrl } = req.body;

    if (!title || !shortDescription || !fullDescription || !price) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newProduct = {
      id: uuidv4(),
      title,
      shortDescription,
      fullDescription,
      price: parseFloat(price),
      priority: priority || 'medium',
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString(),
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
});

// PUT update product
app.put('/api/products/:id', (req, res) => {
  try {
    const index = products.findIndex((p) => p.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    const { title, shortDescription, fullDescription, price, priority, imageUrl } = req.body;
    
    products[index] = {
      ...products[index],
      title: title || products[index].title,
      shortDescription: shortDescription || products[index].shortDescription,
      fullDescription: fullDescription || products[index].fullDescription,
      price: price !== undefined ? parseFloat(price) : products[index].price,
      priority: priority || products[index].priority,
      imageUrl: imageUrl !== undefined ? imageUrl : products[index].imageUrl,
      updatedAt: new Date().toISOString(),
    };
    
    res.json(products[index]);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
});

// DELETE product
app.delete('/api/products/:id', (req, res) => {
  try {
    const index = products.findIndex((p) => p.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    const deletedProduct = products.splice(index, 1)[0];
    res.json({ message: 'Product deleted successfully', product: deletedProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'ProductHub API', 
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      health: '/api/health'
    }
  });
});

// Export for Vercel
module.exports = app;
