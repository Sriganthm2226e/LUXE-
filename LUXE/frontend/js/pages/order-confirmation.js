// Order Confirmation Page - Display order details
// Shows order confirmation and details after successful checkout

document.addEventListener('DOMContentLoaded', () => {
    displayOrderConfirmation();
});

function displayOrderConfirmation() {
    // Get order from localStorage
    const orderData = localStorage.getItem('currentOrder');

    if (!orderData) {
        alert('No order found!');
        window.location.href = 'shop.html';
        return;
    }

    const order = JSON.parse(orderData);

    // Display order ID
    document.getElementById('orderId').textContent = `#${order.orderId}`;

    // Display order date
    const orderDate = new Date(order.orderDate);
    document.getElementById('orderDate').textContent = orderDate.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Display payment method
    const paymentMethodMap = {
        'card': 'Credit/Debit Card',
        'upi': 'UPI',
        'cod': 'Cash on Delivery'
    };
    document.getElementById('paymentMethod').textContent = paymentMethodMap[order.customer.paymentMethod] || order.customer.paymentMethod;

    // Display total amount
    document.getElementById('totalAmount').textContent = `₹${Math.round(order.totals.total).toLocaleString('en-IN')}`;

    // Display shipping address
    const address = order.customer;
    document.getElementById('shippingAddress').innerHTML = `
        <p><strong>${address.fullName}</strong></p>
        <p>${address.address1}</p>
        ${address.address2 ? `<p>${address.address2}</p>` : ''}
        <p>${address.city}, ${address.state} - ${address.pincode}</p>
        <p>Phone: ${address.phone}</p>
        <p>Email: ${address.email}</p>
    `;

    // Display order items
    const itemsList = document.getElementById('orderItemsList');
    itemsList.innerHTML = order.items.map(item => `
        <div class="order-item">
            <div class="order-item-details">
                <span class="item-name">${item.name}</span>
                <span class="item-qty">Qty: ${item.quantity}</span>
            </div>
            <span class="item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        </div>
    `).join('');

    // Add totals summary
    itemsList.innerHTML += `
        <div class="order-totals">
            <div class="order-item">
                <span>Subtotal</span>
                <span>₹${order.totals.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="order-item">
                <span>Tax (18% GST)</span>
                <span>₹${Math.round(order.totals.tax).toLocaleString('en-IN')}</span>
            </div>
            <div class="order-item">
                <span>Shipping</span>
                <span>${order.totals.shipping === 0 ? 'FREE' : '₹' + order.totals.shipping}</span>
            </div>
            <div class="order-item total-row">
                <span><strong>Total</strong></span>
                <span class="text-gold"><strong>₹${Math.round(order.totals.total).toLocaleString('en-IN')}</strong></span>
            </div>
        </div>
    `;
}
