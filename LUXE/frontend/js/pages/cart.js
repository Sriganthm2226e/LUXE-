// LUXE Shopping Cart Management System
// Handles cart operations with localStorage persistence

// Cart Management Functions
const Cart = {
    // Get cart from localStorage
    getCart: function () {
        const cart = localStorage.getItem('luxeCart');
        return cart ? JSON.parse(cart) : [];
    },

    // Save cart to localStorage
    saveCart: function (cart) {
        localStorage.setItem('luxeCart', JSON.stringify(cart));
        this.updateCartCount();
    },

    // Add item to cart
    addItem: function (product) {
        // Check if user is logged in
        if (!this.isLoggedIn()) {
            this.showLoginPrompt();
            return false;
        }

        let cart = this.getCart();

        // Check if item already exists in cart
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        this.saveCart(cart);
        this.showSuccessNotification(product.name);
        return true;
    },

    // Remove item from cart
    removeItem: function (productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
    },

    // Update item quantity
    updateQuantity: function (productId, quantity) {
        let cart = this.getCart();
        const item = cart.find(item => item.id === productId);

        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart(cart);
            }
        }
    },

    // Clear entire cart
    clearCart: function () {
        localStorage.removeItem('luxeCart');
        this.updateCartCount();
    },

    // Get cart item count
    getItemCount: function () {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    // Calculate cart totals
    calculateTotals: function () {
        const cart = this.getCart();
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const tax = subtotal * 0.18; // 18% GST
        const shipping = 0; // Free shipping on all orders
        const total = subtotal + tax + shipping;

        return {
            subtotal: subtotal,
            tax: tax,
            shipping: shipping,
            total: total,
            itemCount: cart.length
        };
    },

    // Check if user is logged in
    isLoggedIn: function () {
        return sessionStorage.getItem('isLoggedIn') === 'true';
    },

    // Get logged in user email
    getUserEmail: function () {
        return sessionStorage.getItem('userEmail') || '';
    },

    // Show login prompt
    showLoginPrompt: function () {
        const shouldLogin = confirm('🔐 Please login to add items to your cart.\n\nWould you like to login now?');
        if (shouldLogin) {
            window.location.href = 'login.html';
        }
    },

    // Show success notification
    showSuccessNotification: function (productName) {
        alert(`✅ ${productName} added to cart!`);
    },

    // Update cart count in navigation
    updateCartCount: function () {
        const cartBadge = document.querySelector('.cart-count');
        if (cartBadge) {
            const count = this.getItemCount();
            cartBadge.textContent = count;
            cartBadge.style.display = count > 0 ? 'flex' : 'none';
        }
    }
};

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateCartCount();
});

// Export Cart object for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Cart;
}
