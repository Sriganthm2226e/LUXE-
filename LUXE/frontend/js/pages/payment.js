// Payment Page - Handle checkout and order placement
// Manages payment form, order creation, and redirection

document.addEventListener('DOMContentLoaded', () => {
    // Check if cart is empty
    const cart = Cart.getCart();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'shop.html';
        return;
    }

    // Display order summary
    displayOrderSummary();

    // Handle payment method selection
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', handlePaymentMethodChange);
    });

    // Pre-fill email if logged in
    const userEmail = Cart.getUserEmail();
    if (userEmail) {
        document.getElementById('email').value = userEmail;
    }

    // Handle form submission
    document.getElementById('checkoutForm').addEventListener('submit', handleOrderPlacement);
});

// Display order summary
function displayOrderSummary() {
    const cart = Cart.getCart();
    const totals = Cart.calculateTotals();

    // Display items
    const orderItemsContainer = document.getElementById('orderItems');
    orderItemsContainer.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        </div>
    `).join('');

    // Display totals
    document.getElementById('subtotal').textContent = `₹${totals.subtotal.toLocaleString('en-IN')}`;
    document.getElementById('tax').textContent = `₹${Math.round(totals.tax).toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`;
    document.getElementById('total').textContent = `₹${Math.round(totals.total).toLocaleString('en-IN')}`;
}

// Handle payment method change
function handlePaymentMethodChange(e) {
    const cardDetails = document.getElementById('cardDetails');
    const upiDetails = document.getElementById('upiDetails');

    // Hide all payment details
    if(cardDetails) cardDetails.style.display = 'none';
    if(upiDetails) upiDetails.style.display = 'none';

    // Show selected payment method details
    if (e.target.value === 'card' && cardDetails) {
        cardDetails.style.display = 'block';
    } else if (e.target.value === 'upi' && upiDetails) {
        upiDetails.style.display = 'block';
    }
}

// Handle order placement
function handleOrderPlacement(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address1: document.getElementById('address1').value,
        address2: document.getElementById('address2').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        pincode: document.getElementById('pincode').value,
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value
    };

    // Get cart and totals
    const cart = Cart.getCart();
    const totals = Cart.calculateTotals();

    // Create order object for API
    const apiOrder = {
        total_amount: totals.total,
        items: cart.map(item => ({
            product_id: item.id,
            quantity: item.quantity,
            price: item.price
        })),
        full_name: formData.fullName,
        phone: formData.phone,
        address: `${formData.address1}${formData.address2 ? ', ' + formData.address2 : ''}, ${formData.city}, ${formData.state} - ${formData.pincode}`
    };

    // Send order to backend
    const apiUrl = '' + '/api/orders';
    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${sessionStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(apiOrder),
    })
        .then(async response => {
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ detail: 'Order submission failed' }));
                throw new Error(errorData.detail || 'Order submission failed');
            }
            return response.json();
        })
        .then(data => {
            // Save order to localStorage for confirmation page display
            const order = {
                orderId: 'LUXE' + data.id.toString().padStart(6, '0'),
                orderDate: data.created_at,
                customer: formData,
                items: cart,
                totals: totals,
                status: 'Confirmed'
            };
            localStorage.setItem('currentOrder', JSON.stringify(order));

            // Clear cart
            Cart.clearCart();

            // Redirect to order confirmation
            window.location.href = 'order-confirmation.html';
        })
        .catch(error => {
            alert('❌ Error placing order: ' + error.message);
        });
}
