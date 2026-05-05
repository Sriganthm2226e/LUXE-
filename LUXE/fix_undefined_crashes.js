const fs = require('fs');
const file = 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js';
let content = fs.readFileSync(file, 'utf8');

// Use safer access patterns for arrays throughout the file
content = content.replace(/(product\.images)\.forEach/g, '($1 || []).forEach');
content = content.replace(/(product\.sizes)\.forEach/g, '($1 || []).forEach');
content = content.replace(/(product\.colors)\.forEach/g, '($1 || []).forEach');
content = content.replace(/(product\.features)\.forEach/g, '($1 || []).forEach');
content = content.replace(/(product\.reviews)\.length/g, '($1 || []).length');
content = content.replace(/(product\.reviews)\.forEach/g, '($1 || []).forEach');
content = content.replace(/(product\.reviews)\.unshift/g, '($1 || []).unshift');
content = content.replace(/(product\.reviews)\.reduce/g, '($1 || []).reduce');
content = content.replace(/(relatedProductIds)\.slice/g, '($1 || []).slice');
content = content.replace(/(product\.related_products)\.slice/g, '($1 || []).slice');

// Fix the main image and thumbnails check even more safely
content = content.replace(
    /const mainImgUrl = \(product\.images && product\.images\[0\]\) \? product\.images\[0\] : \(product\.category === 'hoodies' \? 'fa-vest' : 'fa-shirt'\);/g,
    "const mainImgUrl = (product.images && product.images.length > 0) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt');"
);

fs.writeFileSync(file, content);
console.log('Fixed undefined length errors with defensive coding');
