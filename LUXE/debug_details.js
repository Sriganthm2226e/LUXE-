const fs = require('fs');
const file = 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Remove the aggressive redirect on error and show it on page instead
content = content.replace(
    /window\.location\.href = 'shop\.html';/g,
    `console.error("Redirect blocked for debugging:", error); 
    const container = document.querySelector('.product-details-grid') || document.body;
    container.innerHTML = \`<div class="alert alert-danger m-5">Error: \${error.message}. <a href="shop.html">Back to Shop</a></div>\`;`
);

// 2. Make apiUrl more robust (absolute path from root)
content = content.replace(
    /const apiUrl = \(window\.location\.port === '5500' \? 'http:\/\/' \+ window\.location\.hostname \+ ':8000' : ''\) \+ `\/api\/products\/\${productId}`;/g,
    `const apiUrl = (window.location.port === '5500' ? 'http://' + window.location.hostname + ':8000' : '') + '/api/products/' + productId;`
);

// 3. Robust category check to prevent crashes
content = content.replace(
    /product\.category\.charAt\(0\)\.toUpperCase\(\) \+ product\.category\.slice\(1\)/g,
    `(product.category ? product.category.charAt(0).toUpperCase() + product.category.slice(1) : 'Product')`
);

fs.writeFileSync(file, content);
console.log('Improved product details error handling and routing');
