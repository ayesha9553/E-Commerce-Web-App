const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;
const products = require('./products.json');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Simple cart endpoint (for demo)
app.post('/api/cart', (req, res) => {
  // In a real app, you'd process the cart here
  res.json({ success: true, message: 'Checkout successful!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
