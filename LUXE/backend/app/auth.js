/**
 * Authentication utilities - JWT and password hashing
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('./config');

/**
 * Hash a plain password
 */
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
};

/**
 * Verify a plain password against a hashed password
 */
const verifyPassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};

/**
 * Create a JWT access token
 */
const createAccessToken = (data, expiresIn = null) => {
    const expiry = expiresIn || `${config.ACCESS_TOKEN_EXPIRE_MINUTES}m`;
    return jwt.sign(data, config.SECRET_KEY, {
        algorithm: config.ALGORITHM,
        expiresIn: expiry
    });
};

/**
 * Verify and decode a JWT token
 */
const verifyToken = (token) => {
    try {
        return jwt.verify(token, config.SECRET_KEY, {
            algorithms: [config.ALGORITHM]
        });
    } catch (error) {
        throw new Error(error.message || 'Invalid or expired token');
    }
};

/**
 * Middleware to authenticate requests
 */
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ detail: 'No token provided' });
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ detail: error.message });
    }
};

module.exports = {
    hashPassword,
    verifyPassword,
    createAccessToken,
    verifyToken,
    authenticateToken
};
