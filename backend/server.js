const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const dataFilePath = path.join(__dirname, 'data', 'products.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize products file with sample data if it doesn't exist
const initializeProducts = () => {
  if (!fs.existsSync(dataFilePath)) {
    const sampleProducts = [
      {
        id: uuidv4(),
        title: 'Wireless Bluetooth Headphones',
        shortDescription: 'Premium noise-canceling headphones with 30-hour battery life',
        fullDescription: 'Experience crystal-clear audio with our premium wireless Bluetooth headphones. Features active noise cancellation, 30-hour battery life, comfortable over-ear design, and seamless connectivity with all your devices. Perfect for music lovers, gamers, and professionals who demand the best audio quality.',
        price: 199.99,
        priority: 'high',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Smart Fitness Watch',
        shortDescription: 'Advanced health tracking with GPS and heart rate monitor',
        fullDescription: 'Stay on top of your health and fitness goals with our advanced smartwatch. Features include GPS tracking, heart rate monitoring, sleep analysis, and water resistance up to 50 meters. Compatible with both iOS and Android devices. Track your workouts, receive notifications, and more.',
        price: 299.99,
        priority: 'medium',
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Professional Camera Drone',
        shortDescription: '4K camera drone with obstacle avoidance and 45-min flight time',
        fullDescription: 'Capture stunning aerial footage with our professional-grade camera drone. Features a 4K HDR camera, 3-axis gimbal stabilization, intelligent obstacle avoidance, and an impressive 45-minute flight time. Perfect for photographers, videographers, and content creators looking to take their work to new heights.',
        price: 899.99,
        priority: 'high',
        imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Mechanical Gaming Keyboard',
        shortDescription: 'RGB backlit keyboard with Cherry MX switches',
        fullDescription: 'Elevate your gaming experience with our premium mechanical keyboard. Features genuine Cherry MX switches, per-key RGB lighting, durable aluminum frame, and programmable macros. The anti-ghosting technology ensures every keystroke is registered, giving you the competitive edge you need.',
        price: 149.99,
        priority: 'medium',
        imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Portable Power Bank',
        shortDescription: '20000mAh fast charging power bank with LED display',
        fullDescription: 'Never run out of battery again with our high-capacity portable power bank. With 20000mAh capacity, you can charge your smartphone multiple times. Features fast charging support, LED display showing remaining power, and multiple output ports for charging several devices simultaneously.',
        price: 49.99,
        priority: 'low',
        imageUrl: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Wireless Charging Pad',
        shortDescription: 'Fast wireless charger compatible with all Qi-enabled devices',
        fullDescription: 'Simplify your charging routine with our sleek wireless charging pad. Supports fast charging for all Qi-enabled devices including iPhones, Samsung Galaxy, and more. The slim, non-slip design looks great on any desk or nightstand. Features overheating protection and foreign object detection for safe charging.',
        price: 29.99,
        priority: 'low',
        imageUrl: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=800',
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(dataFilePath, JSON.stringify(sampleProducts, null, 2));
    console.log('Sample products initialized');
  }
};

// Read products from file
const readProducts = () => {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Write products to file
const writeProducts = (products) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2));
};

// Initialize products
initializeProducts();

// Routes

// GET all products
app.get('/api/products', (req, res) => {
  try {
    const products = readProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  try {
    const products = readProducts();
    const product = products.find((p) => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error: error.message });
  }
});

// POST create new product
app.post('/api/products', (req, res) => {
  try {
    const { title, shortDescription, fullDescription, price, priority, imageUrl } = req.body;
    
    if (!title || !shortDescription || !fullDescription || price === undefined || !priority) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    const products = readProducts();
    
    const newProduct = {
      id: uuidv4(),
      title,
      shortDescription,
      fullDescription,
      price: parseFloat(price),
      priority,
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString(),
    };
    
    products.unshift(newProduct);
    writeProducts(products);
    
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
});

// PUT update product
app.put('/api/products/:id', (req, res) => {
  try {
    const products = readProducts();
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
    
    writeProducts(products);
    
    res.json(products[index]);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
});

// DELETE product
app.delete('/api/products/:id', (req, res) => {
  try {
    const products = readProducts();
    const index = products.findIndex((p) => p.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    const deletedProduct = products.splice(index, 1)[0];
    writeProducts(products);
    
    res.json({ message: 'Product deleted successfully', product: deletedProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📦 API endpoints available at http://localhost:${PORT}/api`);
});
