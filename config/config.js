// Configuration settings for the application
module.exports = {
    // Server configuration
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost',
    
    // Environment
    env: process.env.NODE_ENV || 'development',
    
    // Paths
    publicPath: 'public',
    viewsPath: 'views',
    
    // Application info
    appName: 'Council of Arab Economic Unity',
    appVersion: '1.0.0',
    
    // Auto-restart enabled with nodemon
    autoRestart: true
};
