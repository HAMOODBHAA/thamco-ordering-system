const express = require('express');
const cors = require('cors');

const app = express();

// Enable CORS so frontend can call the API
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Function 1: Health Check
app.get('/', (req, res) => {
  res.json({ message: 'ThAmCo API Gateway is running' });
});

// Function 2: Browse Products
app.get('/products', (req, res) => {
  res.json([
    { id: 1, name: 'Laptop', price: 900 },
    { id: 2, name: 'Mouse', price: 20 },
    { id: 3, name: 'Keyboard', price: 50 },
    { id: 4, name: 'Monitor', price: 200 },
    { id: 5, name: 'Headphones', price: 120 },
    { id: 6, name: 'Webcam', price: 80 },
    { id: 7, name: 'Printer', price: 150 }
  ]);
});

// Function 3: User Registration (Mock)
app.post('/register', (req, res) => {
  const { name, email } = req.body;

  res.json({
    status: 'success',
    message: 'User registered successfully',
    user: { name, email }
  });
});

// Function 4: Create Order
app.post('/orders', (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return res.status(400).json({
      message: 'Invalid order data'
    });
  }

  res.json({
    message: 'Order created successfully',
    order: {
      productId,
      quantity,
      status: 'CONFIRMED'
    }
  });
});

// Start API Gateway only when running normally (not during tests)
const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
  });
}

// Export app for automated testing
module.exports = app;
