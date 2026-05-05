// Cart Page - Display and manage cart items
// Handles cart page UI and interactions

document.addEventListener('DOMContentLoaded', () => {
    displayCartItems();
    updateCartSummary();

    // Checkout button handler
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        const cart = Cart.getCart();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Redirect to payment page
        window.location.href = 'payment.html';
    });
});

// Display cart items
function displayCartItems() {
    const cart = Cart.getCart();
    const container = document.getElementById('cartItemsContainer');
    const emptyCart = document.getElementById('emptyCart');

    if (cart.length === 0) {
        container.innerHTML = '';
        emptyCart.style.display = 'block';
        return;
    }

    emptyCart.style.display = 'none';

    container.innerHTML = cart.map(item => `
        <div class="cart-item" data-product-id="${item.id}">
            <div class="cart-item-image">
                ${(item.image && item.image.includes("/")) ? `<img src="${item.image}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">` : `<i class="fa-solid ${item.image || 'fa-vest'} text-gold"></i>`}
            </div>
            <div class="cart-item-details">
                <h3 class="brand-font">${item.name}</h3>
                <p class="item-price">₹${item.price.toLocaleString('en-IN')}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateItemQuantity('${item.id}', ${item.quantity - 1})">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="updateItemQuantity('${item.id}', ${item.quantity + 1})">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
            <div class="cart-item-total">
                <p class="item-subtotal">₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
            </div>
            <button class="remove-item" onclick="removeCartItem('${item.id}')">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// Update item quantity
window.updateItemQuantity = function (productId, newQuantity) {
    if (newQuantity < 1) {
        const confirmRemove = confirm('Remove this item from cart?');
        if (!confirmRemove) return;
    }

    Cart.updateQuantity(productId, newQuantity);
    displayCartItems();
    updateCartSummary();
}

// Remove item from cart
window.removeCartItem = function (productId) {
    const confirmRemove = confirm('Are you sure you want to remove this item?');
    if (confirmRemove) {
        Cart.removeItem(productId);
        displayCartItems();
        updateCartSummary();
    }
}

// Update cart summary
function updateCartSummary() {
    const totals = Cart.calculateTotals();

    document.getElementById('subtotal').textContent = `₹${totals.subtotal.toLocaleString('en-IN')}`;
    document.getElementById('tax').textContent = `₹${Math.round(totals.tax).toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`;
    document.getElementById('total').textContent = `₹${Math.round(totals.total).toLocaleString('en-IN')}`;
}
