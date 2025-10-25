// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const config = require('./config/config');
const routes = require('./routes/index');
const pageController = require('./controllers/pageController');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, config.publicPath)));

// View engine setup (assuming EJS or similar)
app.set('views', path.join(__dirname, config.viewsPath));
app.set('view engine', 'ejs'); // 👈 Add this if you're using EJS

// Dev logging
if (config.env === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });
}

// Routes
app.use('/', routes);

// Root test route (optional)
app.get('/', (req, res) => {
  res.send('✅ Express app running. Check DB connection separately.');
});

// Error handlers
app.use(pageController.handleNotFound); // 404

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

module.exports = app;