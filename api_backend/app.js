// app.js
const express = require('express');
const pool = require('./db'); // import MySQL connection
const app = express();
const PORT = 3000;

// Basic route
app.get('/', (req, res) => {
  res.send('🟢 Server is running!');
});

// API route to get all products
app.get('/products', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products_db'); // query products table
    res.json({ products: rows }); // send as JSON
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong!' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
