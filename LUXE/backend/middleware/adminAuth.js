const { verifyToken } = require('../app/auth');

const adminAuthMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ detail: 'No token provided' });
    }

    try {
        const decoded = verifyToken(token);
        if (decoded.role !== 'admin') {
            return res.status(403).json({ detail: 'Access forbidden. Admin role required.' });
        }
        req.admin = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ detail: 'Invalid or expired token' });
    }
};

module.exports = adminAuthMiddleware;
