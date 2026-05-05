/**
 * Add to Cart functionality for product listing pages
 * Handles both dynamically loaded and static product cards
 */
document.addEventListener('DOMContentLoaded', () => {
    // Handle all Add to Cart buttons on the page
    setupAddToCartButtons();

    // Handle product card clicks for navigation
    setupProductCardClicks();
});

function setupAddToCartButtons() {
    // Get all Add to Cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation(); // Prevent card click event

            // Get product info from the card
            const productCard = this.closest('.product-item');
            if (!productCard) return;

            const productName = productCard.querySelector('.brand-font')?.textContent || 'Product';
            const priceText = productCard.querySelector('.product-price')?.textContent || '₹0';
            const price = parseFloat(priceText.replace(/[₹,]/g, ''));
            const productId = this.getAttribute('data-id') || generateProductId(productName);
            const iconClass = productCard.querySelector('.fa-vest') ? 'fa-vest' : 'fa-shirt';

            // Create product object
            const product = {
                id: productId,
                name: productName,
                price: price,
                image: iconClass
            };

            // Check if Cart is available
            if (typeof Cart !== 'undefined') {
                // Check if user is logged in
                if (!Cart.isLoggedIn()) {
                    const shouldLogin = confirm('🔐 Please login to add items to your cart.\\n\\nWould you like to login now?');
                    if (shouldLogin) {
                        window.location.href = 'login.html';
                    }
                    return;
                }

                // Add to cart
                let cart = Cart.getCart();
                const existingItem = cart.find(item => item.id === product.id);

                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        ...product,
                        quantity: 1
                    });
                }

                Cart.saveCart(cart);

                // Visual feedback
                const originalText = this.textContent;
                const originalBg = this.style.background;

                this.textContent = '✓ Added!';
                this.style.background = '#4CAF50';
                this.disabled = true;

                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = originalBg;
                    this.disabled = false;
                }, 1500);

                // Show notification
                showNotification(`✅ ${productName} added to cart!`);
            } else {
                alert('❌ Cart system not loaded. Please refresh the page.');
            }
        });
    });
}

// Generate a simple product ID from name
function generateProductId(name) {
    return name.toLowerCase().replace(/\s+/g, '-');
}

// Show notification
function showNotification(message) {
    // Check if notification already exists
    let notification = document.querySelector('.cart-notification');

    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #1a1a1a;
            color: #d4af37;
            padding: 15px 25px;
            border-radius: 8px;
            border: 1px solid #d4af37;
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
            z-index: 10000;
            font-size: 14px;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.style.display = 'block';

    // Auto-hide after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 300);
    }, 3000);
}

// Setup product card click handlers for navigation
function setupProductCardClicks() {
    const productCards = document.querySelectorAll('.product-item');

    productCards.forEach(card => {
        // Make card clickable (but not the button)
        card.style.cursor = 'pointer';

        card.addEventListener('click', function (e) {
            // Don't navigate if clicking the Add to Cart button
            if (e.target.classList.contains('btn-add-cart') ||
                e.target.closest('.btn-add-cart')) {
                return;
            }

            // Get product ID from button or generate from name
            const addBtn = this.querySelector('.btn-add-cart');
            const productName = this.querySelector('.brand-font')?.textContent || '';
            const productId = addBtn?.getAttribute('data-id') || generateProductId(productName);

            // Navigate to product details page
            if (productId) {
                window.location.href = `product-details.html?id=${productId}`;
            }
        });
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
