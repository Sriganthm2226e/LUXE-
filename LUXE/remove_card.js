const fs = require('fs');
const path = 'c:/HOSTING/LUXE/LUXE/frontend/pages/payment.html';
let content = fs.readFileSync(path, 'utf8');

// Remove Card Option
content = content.replace(/<label class="payment-option">\s*<input type="radio" name="paymentMethod" value="card" checked>\s*<div class="payment-card">\s*<i class="fa-solid fa-credit-card"><\/i>\s*<span>Credit \/ Debit Card<\/span>\s*<\/div>\s*<\/label>/, '');

// Set UPI as checked
content = content.replace('name="paymentMethod" value="upi"', 'name="paymentMethod" value="upi" checked');

// Remove Card Details div
content = content.replace(/<div id="cardDetails" class="payment-details">[\s\S]*?<\/div>\s*<\/div>/, '</div>');

fs.writeFileSync(path, content);
console.log('Payment method updated successfully');
