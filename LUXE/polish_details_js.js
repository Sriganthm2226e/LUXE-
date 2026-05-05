const fs = require('fs');
const file = 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Fix breadcrumb to be dynamic
content = content.replace(
    /document\.getElementById\('breadcrumb-category'\)\.textContent = product\.category === 'hoodies' \? 'Hoodies' : 'Polo T-Shirts';/g,
    `document.getElementById('breadcrumb-category').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);`
);

// 2. Fix Add to Cart alert messaging (optionally use a better UI later)
// (Already looks okay for now)

// 3. Ensure quantity selector works properly with the updated logic
// (Looks okay)

fs.writeFileSync(file, content);
console.log('Polished product details JS');
