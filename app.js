const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const mongoose = require('mongoose');

// MongoDB connection
mongoose.connect('mongodb+srv://noorjahanpp786:Noor1234@cluster0.dcftkxo.mongodb.net//productsDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));
const app = express();

app.use(bodyParser.json(
));
const PRODUCTS_FILE = './products.json';




// Utility: read products
function readProducts() {
  const data = fs.readFileSync(PRODUCTS_FILE);
  return JSON.parse(data);
}

// Utility: write products
function writeProducts(products) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
}

// GET: /getProducts
app.get('/getProducts', (req, res) => {
  const products = readProducts();
  res.json(products);
});

// POST: /addProduct
app.post('/addProduct', (req, res) => {
  const products = readProducts();
  const newProduct = req.body;
  products.push(newProduct);
  writeProducts(products);
  res.json({ message: 'Product added successfully', product: newProduct });
});

// DELETE: /deleteProduct/:id
app.delete('/deleteProduct/:id', (req, res) => {
  const products = readProducts();
  const productId = parseInt(req.params.id);
  const updatedProducts = products.filter(p => p.productId !== productId);
  writeProducts(updatedProducts);
  res.json({ message: `Product ${productId} deleted successfully` });
});

// PUT: /updateProduct/:id
app.put('/updateProduct/:id', (req, res) => {
  const products = readProducts();
  const productId = parseInt(req.params.id);
  const updatedProducts = products.map(p => {
    if (p.productId === productId) {
      return { ...p, description: req.body.description };
    }
    return p;
  });
  writeProducts(updatedProducts);
  res.json({ message: `Product ${productId} updated successfully` });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});