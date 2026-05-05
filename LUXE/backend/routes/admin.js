const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const adminController = require('../controllers/adminController');
const adminAuth = require('../middleware/adminAuth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload dir exists
const uploadDir = path.join(__dirname, '../../frontend/uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer - use MEMORY storage so Sharp can process buffer directly (avoids Windows disk flush race condition)
const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB per file
});

// --- PUBLIC ADMIN ROUTES ---
router.post('/login', [
    body('username').notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required')
], adminController.login);

// Endpoint to create first admin account securely
router.get('/seed', adminController.seed);

// --- PROTECTED ADMIN ROUTES ---
router.use(adminAuth);

// Dashboard Stats
router.get('/stats', adminController.getStats);

// Products
router.get('/products', adminController.getProducts);
router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);

// Upload endpoint for images
router.post('/upload', (req, res, next) => {
    upload.array('images', 10)(req, res, async function(err) {
        if (err) {
            console.error("Upload multer error:", err.message, err.code);
            return res.status(400).json({ detail: 'Upload error: ' + (err.message || 'Failed to upload images') });
        }
        
        try {
            if (!req.files || req.files.length === 0) {
                console.error("Upload: No files received.");
                return res.status(400).json({ detail: 'No files received by server' });
            }

            console.log("Upload: Received", req.files.length, "file(s)");

            const sharp = require('sharp');
            const processedUrls = [];

            for (const file of req.files) {
                const fileName = 'compressed-prod-' + Date.now() + '.jpg';
                const outputPath = path.join(uploadDir, fileName);

                console.log("Processing:", file.originalname, "size:", file.size, "bytes, buffer length:", file.buffer?.length);

                try {
                    await sharp(file.buffer)
                        .resize(3840, 2160, { fit: 'inside', withoutEnlargement: true })
                        .jpeg({ quality: 90, progressive: true })
                        .toFile(outputPath);

                    processedUrls.push('uploads/' + fileName);
                    console.log("Processed OK:", fileName);
                } catch (sharpErr) {
                    console.error("Sharp error for", file.originalname, ":", sharpErr.message);
                    return res.status(500).json({ detail: 'Image processing failed: ' + sharpErr.message });
                }
            }

            res.json({ success: true, urls: processedUrls });
        } catch (error) {
            console.error("Upload handler error:", error.message);
            res.status(500).json({ detail: 'Server error: ' + error.message });
        }
    });
});

// Orders
router.get('/orders', adminController.getOrders);
router.get('/orders/:id', adminController.getOrderById);
router.put('/orders/:id/status', adminController.updateOrderStatus);

// Users (Customers)
router.get('/users', adminController.getUsers);
router.get('/users/:id', adminController.getUserById);

// Contact Messages
router.get('/messages', adminController.getMessages);

// Blog (Content Management)
router.get('/blog', adminController.getBlogs);
router.post('/blog', adminController.createBlog);
router.put('/blog/:id', adminController.updateBlog);
router.delete('/blog/:id', adminController.deleteBlog);

// Promotions / Announcements (Homepage Banners)
router.get('/promotions', adminController.getPromotions);
router.post('/promotions', adminController.createPromotion);
router.put('/promotions/:id', adminController.updatePromotion);
router.delete('/promotions/:id', adminController.deletePromotion);

module.exports = router;
