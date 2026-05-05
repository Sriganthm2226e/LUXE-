/**
 * LUXE Brand API - Express Server
 */
const express = require('express');
const cors = require('cors');
const { body, validationResult } = require('express-validator');
const config = require('./config');
const { sequelize, testConnection } = require('./database');
const { User, Product, Order, ContactMessage, Blog, Promotion } = require('./models');

const { hashPassword, verifyPassword, createAccessToken, authenticateToken } = require('./auth');

// Initialize Express app
const app = express();

// Trust proxy for Cloudflare/Tunnels (Important for rate limit)
app.set('trust proxy', 1);

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Rate Limiting
const rateLimit = require('express-rate-limit');
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 500,
    message: { detail: "Too many requests from this IP, please try again after 15 minutes" },
    standardHeaders: true,
    legacyHeaders: false,
    validate: { xForwardedForHeader: false },
    skip: (req) => req.path.includes('/upload') // Don't rate-limit uploads
});
app.use('/api/', apiLimiter);

const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 20,
    message: { detail: "Too many login attempts, please try again after an hour" },
    standardHeaders: true,
    legacyHeaders: false,
    validate: { xForwardedForHeader: false }
});
app.use('/api/auth/login', authLimiter);
app.use('/api/admin/login', authLimiter);

// Serve Frontend Static Files
const path = require('path');
app.use(express.static(path.join(__dirname, '../../frontend')));

// Serve index.html for the root path explicitly
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/index.html'));
});


// CORS Configuration
const corsOptions = {
    origin: config.ALLOWED_ORIGINS[0] === '*' ? '*' : config.ALLOWED_ORIGINS,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Root API endpoint
app.get('/api', (req, res) => {
    res.json({ message: 'Welcome to LUXE Brand API' });
});

// Admin API
const adminRoutes = require('../routes/admin');
app.use('/api/admin', adminRoutes);

// --- AUTH ENDPOINTS ---

/**
 * POST /api/auth/signup
 * Register a new user
 */
app.post('/api/auth/signup',
    [
        body('email').isEmail().withMessage('Invalid email address'),
        body('full_name').notEmpty().withMessage('Full name is required'),
        body('password')
            .isLength({ min: 8, max: 15 })
            .withMessage('Password must be between 8 and 15 characters')
    ],
    async (req, res) => {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ detail: errors.array()[0].msg });
        }

        try {
            const { email, full_name, password } = req.body;

            // Check if user already exists
            const existingUser = await User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(400).json({ detail: 'Email already registered' });
            }

            // Hash password
            const hashedPassword = await hashPassword(password);

            // Create new user
            const newUser = await User.create({
                email,
                full_name,
                hashed_password: hashedPassword
            });

            // Create access token
            const accessToken = createAccessToken({ sub: newUser.email });

            res.status(200).json({
                user: {
                    email: newUser.email,
                    full_name: newUser.full_name,
                    id: newUser.id
                },
                access_token: accessToken,
                token_type: 'bearer'
            });
        } catch (error) {
            console.error('Signup error:', error);
            res.status(500).json({ detail: 'Internal server error' });
        }
    }
);

/**
 * POST /api/auth/login
 * Login user
 */
app.post('/api/auth/login',
    [
        body('email').isEmail().withMessage('Invalid email address'),
        body('password').notEmpty().withMessage('Password is required')
    ],
    async (req, res) => {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ detail: errors.array()[0].msg });
        }

        try {
            const { email, password } = req.body;

            // Find user
            const user = await User.findOne({ where: { email } });
            if (!user) {
                return res.status(401).json({ detail: 'Incorrect email or password' });
            }

            // Verify password
            const isValidPassword = await verifyPassword(password, user.hashed_password);
            if (!isValidPassword) {
                return res.status(401).json({ detail: 'Incorrect email or password' });
            }

            // Create access token
            const accessToken = createAccessToken({ sub: user.email });

            res.status(200).json({
                user: {
                    email: user.email,
                    full_name: user.full_name,
                    id: user.id
                },
                access_token: accessToken,
                token_type: 'bearer'
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ detail: 'Internal server error' });
        }
    }
);

// --- PRODUCT ENDPOINTS ---

/**
 * GET /api/products
 * Get all products (with optional category filter)
 */
app.get('/api/products', async (req, res) => {
    try {
        const { category } = req.query;
        let where = {};
        if (category) {
            const { Op } = require('sequelize');
            where = {
                category: {
                    [Op.like]: `%${category}%`
                }
            };
        }

        const products = await Product.findAll({ where });
        res.json(products);
    } catch (error) {
        console.error('Get products error:', error);
        res.status(500).json({ detail: 'Internal server error' });
    }
});

/**
 * GET /api/products/:product_id
 * Get a single product by ID
 */
app.get('/api/products/:product_id', async (req, res) => {
    try {
        const { product_id } = req.params;
        const product = await Product.findByPk(product_id, {
            include: ['reviews']
        });

        if (!product) {
            return res.status(404).json({ detail: 'Product not found' });
        }

        res.json(product);
    } catch (error) {
        console.error('Get product error:', error);
        res.status(500).json({ detail: 'Internal server error' });
    }
});

/**
 * GET /api/products/search
 * Global search for products
 */
app.get('/api/products/search', async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);
        
        const { Op } = require('sequelize');
        const products = await Product.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.like]: `%${q}%` } },
                    { short_desc: { [Op.like]: `%${q}%` } },
                    { category: { [Op.like]: `%${q}%` } }
                ]
            }
        });
        res.json(products);
    } catch (error) {
        console.error('Search products error:', error);
        res.status(500).json({ detail: 'Internal server error' });
    }
});

// --- BLOG ENDPOINTS ---

/**
 * GET /api/blogs
 * Get all blog posts
 */
app.get('/api/blogs', async (req, res) => {
    try {
        const blogs = await Blog.findAll({
            order: [['created_at', 'DESC']]
        });
        res.json(blogs);
    } catch (error) {
        console.error('Get blogs error:', error);
        res.status(500).json({ detail: 'Internal server error' });
    }
});

/**
 * GET /api/blogs/:id
 * Get a single blog post by ID
 */
app.get('/api/blogs/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findByPk(id);
        if (!blog) {
            return res.status(404).json({ detail: 'Blog not found' });
        }
        res.json(blog);
    } catch (error) {
        console.error('Get blog error:', error);
        res.status(500).json({ detail: 'Internal server error' });
    }
});

// --- PROMOTIONS PUBLIC ENDPOINT ---

/**
 * GET /api/promotions
 * Returns all active promotions for the homepage
 */
app.get('/api/promotions', async (req, res) => {
    try {
        const promos = await Promotion.findAll({
            where: { is_active: true },
            order: [['created_at', 'DESC']]
        });
        res.json(promos);
    } catch (error) {
        console.error('Get promotions error:', error);
        res.status(500).json({ detail: 'Internal server error' });
    }
});

// --- ORDER ENDPOINTS ---

/**
 * POST /api/orders
 * Create a new order (requires authentication)
 */
app.post('/api/orders',
    authenticateToken,
    [
        body('items').isArray().withMessage('Items must be an array'),
        body('total_amount').isFloat({ min: 0 }).withMessage('Total amount must be a positive number'),
        body('full_name').optional().notEmpty().withMessage('Full name is required if provided'),
        body('phone').optional().notEmpty().withMessage('Phone number is required if provided'),
        body('address').optional().notEmpty().withMessage('Shipping address is required if provided')
    ],
    async (req, res) => {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ detail: errors.array()[0].msg });
        }

        try {
            const { items, total_amount, full_name, phone, address } = req.body;
            const userEmail = req.user.sub;

            // Find user
            const user = await User.findOne({ where: { email: userEmail } });
            if (!user) {
                return res.status(404).json({ detail: 'User not found' });
            }

            // Create order
            const newOrder = await Order.create({
                user_id: user.id,
                total_amount,
                items,
                status: 'confirmed',
                full_name,
                phone_number: phone,
                shipping_address: address
            });

            res.status(200).json(newOrder);
        } catch (error) {
            console.error('Create order error details:', error);
            res.status(500).json({ detail: 'Internal server error: ' + error.message });
        }
    }
);

// --- CONTACT ENDPOINTS ---

/**
 * POST /api/contact
 * Submit a contact message
 */
app.post('/api/contact',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Invalid email address'),
        body('subject').notEmpty().withMessage('Subject is required'),
        body('message').notEmpty().withMessage('Message is required')
    ],
    async (req, res) => {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ detail: errors.array()[0].msg });
        }

        try {
            const { name, email, subject, message } = req.body;

            const newMessage = await ContactMessage.create({
                name,
                email,
                subject,
                message
            });

            res.status(200).json(newMessage);
        } catch (error) {
            console.error('Contact message error:', error);
            res.status(500).json({ detail: 'Internal server error' });
        }
    }
);

// Initialize database and start server
const startServer = async () => {
    try {
        // Test database connection
        await testConnection();

        // Sync database models (create tables if they don't exist)
        await sequelize.sync();
        console.log('✅ Database models synchronized');

        // Start server
        app.listen(config.PORT, config.HOST, () => {
            console.log('========================================');
            console.log('LUXE Brand API Server');
            console.log('========================================');
            console.log(`Server running on http://${config.HOST}:${config.PORT}`);
            console.log(`Environment: ${config.DEBUG ? 'Development' : 'Production'}`);
            console.log('========================================');
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

// Start the server
startServer();

module.exports = app;
