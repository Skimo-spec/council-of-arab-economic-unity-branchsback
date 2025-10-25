// server.js
require('dotenv').config();
const config = require('./config/config');
const { connectDB } = require('./config/db');
const app = require('./app');

// Connect to DB first
connectDB().then(() => {
  // Then start server
  const server = app.listen(config.port, config.host, () => {
    console.log('='.repeat(50));
    console.log(`🚀 ${config.appName}`);
    console.log(`📡 Server running on http://${config.host}:${config.port}`);
    console.log(`🌍 Environment: ${config.env}`);
    console.log(`📦 Version: ${config.appVersion}`);
    console.log('='.repeat(50));
  });

  // Handle errors
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`❌ Port ${config.port} is already in use`);
    } else {
      console.error('❌ Server error:', error);
    }
    process.exit(1);
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('👋 SIGTERM signal received: closing HTTP server');
    server.close(() => {
      console.log('✅ HTTP server closed');
      process.exit(0);
    });
  });
}).catch((err) => {
  console.error('Failed to start due to DB error:', err);
  process.exit(1);
});