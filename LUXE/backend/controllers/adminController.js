const { Admin, Product, Order, User, ContactMessage, Blog, Promotion } = require('../app/models');
const { createAccessToken, verifyPassword, hashPassword } = require('../app/auth');
const { validationResult } = require('express-validator');

// Auth
exports.login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ detail: errors.array()[0].msg });
    try {
        const { username, password } = req.body;
        const admin = await Admin.findOne({ where: { username } });
        if (!admin) return res.status(401).json({ detail: 'Incorrect username or password' });

        const isValidPassword = await verifyPassword(password, admin.password);
        if (!isValidPassword) return res.status(401).json({ detail: 'Incorrect username or password' });

        const accessToken = createAccessToken({ sub: admin.username, role: 'admin' });
        res.json({ access_token: accessToken, token_type: 'bearer', username: admin.username });
    } catch (error) {
        console.error(error);
        res.status(500).json({ detail: 'Internal server error' });
    }
};

exports.seed = async (req, res) => {
    try {
        const exists = await Admin.findOne({ where: { username: 'admin' } });
        if (exists) return res.json({ message: 'Admin already initialized' });
        const hashed = await hashPassword('admin123');
        await Admin.create({ username: 'admin', password: hashed });
        res.json({ message: 'Admin initialized: admin / admin123' });
    } catch (error) {
        res.status(500).json({ detail: 'Internal server error' });
    }
};

// Dashboard Stats
exports.getStats = async (req, res) => {
    try {
        const totalOrders = await Order.count();
        const totalUsers = await User.count();
        const totalProducts = await Product.count();
        const recentOrders = await Order.findAll({ limit: 5, order: [['created_at', 'DESC']], include: { model: User, as: 'owner', attributes: ['email', 'full_name'] } });
        res.json({ totalOrders, totalUsers, totalProducts, recentOrders });
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch stats' });
    }
};

// Products
exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ detail: 'Failed to create product' });
    }
};

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch products' });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await Product.update(req.body, { where: { id } });
        if (!updated && req.body.id !== id) {
            // some DBs update by ID so checking rows affected
        }
        const updatedProduct = await Product.findByPk(id);
        if(!updatedProduct) return res.status(404).json({ detail: 'Product not found' });
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to update product' });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Product.destroy({ where: { id } });
        if (!deleted) return res.status(404).json({ detail: 'Product not found' });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ detail: 'Failed to delete product' });
    }
};

// Orders
exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({ include: { model: User, as: 'owner', attributes: ['email', 'full_name'] } });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch orders' });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findByPk(id, { include: { model: User, as: 'owner', attributes: ['email', 'full_name'] } });
        if (!order) return res.status(404).json({ detail: 'Order not found' });
        res.json(order);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch order' });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { order_status } = req.body;
        if (!order_status) return res.status(400).json({detail: 'order_status is required'});
        const [updated] = await Order.update({ status: order_status }, { where: { id } });
        if (!updated && order_status) {}
        const updatedOrder = await Order.findByPk(id);
        if(!updatedOrder) return res.status(404).json({ detail: 'Order not found' });
        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to update order status' });
    }
};

// Users & Messages
exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['hashed_password'] } });
        res.json(users);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch users' });
    }
};

exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id, { attributes: { exclude: ['hashed_password'] } });
        if (!user) return res.status(404).json({ detail: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch user' });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const messages = await ContactMessage.findAll();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch messages' });
    }
};

// Blog
exports.createBlog = async (req, res) => {
    try {
        const blog = await Blog.create(req.body);
        res.json(blog);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to create blog' });
    }
};

exports.getBlogs = async (req, res) => {
    try {
        const blogs = await Blog.findAll();
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch blogs' });
    }
};

exports.updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await Blog.update(req.body, { where: { id } });
        const blog = await Blog.findByPk(id);
        if(!blog) return res.status(404).json({ detail: 'Blog not found' });
        res.json(blog);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to update blog' });
    }
};

exports.deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Blog.destroy({ where: { id } });
        if (!deleted) return res.status(404).json({ detail: 'Blog not found' });
        res.json({ message: 'Blog deleted successfully' });
    } catch (error) {
        res.status(500).json({ detail: 'Failed to delete blog' });
    }
};

// ─── PROMOTIONS ──────────────────────────────────────────────────────────────

exports.getPromotions = async (req, res) => {
    try {
        const promos = await Promotion.findAll({ order: [['created_at', 'DESC']] });
        res.json(promos);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to fetch promotions' });
    }
};

exports.createPromotion = async (req, res) => {
    try {
        const { type, title, subtitle, description, image, cta_text, cta_link, badge_text, is_active } = req.body;
        if (!title) return res.status(400).json({ detail: 'Title is required' });
        const promo = await Promotion.create({ type, title, subtitle, description, image, cta_text, cta_link, badge_text, is_active });
        res.status(201).json(promo);
    } catch (error) {
        console.error('Create promo error:', error);
        res.status(500).json({ detail: 'Failed to create promotion' });
    }
};

exports.updatePromotion = async (req, res) => {
    try {
        const { id } = req.params;
        const promo = await Promotion.findByPk(id);
        if (!promo) return res.status(404).json({ detail: 'Promotion not found' });
        await promo.update(req.body);
        res.json(promo);
    } catch (error) {
        res.status(500).json({ detail: 'Failed to update promotion' });
    }
};

exports.deletePromotion = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Promotion.destroy({ where: { id } });
        if (!deleted) return res.status(404).json({ detail: 'Promotion not found' });
        res.json({ message: 'Promotion deleted' });
    } catch (error) {
        res.status(500).json({ detail: 'Failed to delete promotion' });
    }
};
