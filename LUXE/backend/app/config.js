/**
 * Configuration management for LUXE Backend
 */
require('dotenv').config({ path: require('path').join(__dirname, '../config/.env') });

const config = {
    // Security
    SECRET_KEY: process.env.SECRET_KEY || 'luxe-corporate-product-secret-key',
    ALGORITHM: process.env.ALGORITHM || 'HS256',
    ACCESS_TOKEN_EXPIRE_MINUTES: parseInt(process.env.ACCESS_TOKEN_EXPIRE_MINUTES || '1440'),

    // Database
    DATABASE_PATH: process.env.DATABASE_PATH || '../../database/luxe_brand.db',
    DATABASE_URL: process.env.DATABASE_URL || 'sqlite:///../../database/luxe_brand.db',

    // CORS
    ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : ['*'],

    // Server
    HOST: process.env.HOST || '0.0.0.0',
    PORT: parseInt(process.env.PORT || '8000'),
    DEBUG: (process.env.DEBUG || 'true').toLowerCase() === 'true',

    // App Info
    APP_NAME: 'LUXE Brand API',
    APP_DESCRIPTION: 'Corporate Backend for LUXE Company',
    VERSION: '1.0.0'
};

module.exports = config;
