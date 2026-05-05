const fs = require('fs');
const file = 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js';
let content = fs.readFileSync(file, 'utf8');

// Helper search/replace blocks for product-details.js

// 1. Fix main image loading logic
content = content.replace(
    /const iconClass = product\.category === 'hoodies' \? 'fa-vest' : 'fa-shirt';\s+mainImage\.innerHTML = `\$\{.*?\}`;/g,
    `const mainImgUrl = (product.images && product.images[0]) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt');
    mainImage.innerHTML = (mainImgUrl.includes('/')) ? \`<img src="\${mainImgUrl}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">\` : \`<i class="fa-solid \${mainImgUrl} text-gold"></i>\`;`
);

// 2. Fix thumbnail loading logic
content = content.replace(
    /thumbnail\.innerHTML = `\$\{.*?\}`;/g,
    `const thumbUrl = image;
        thumbnail.innerHTML = (thumbUrl.includes('/')) ? \`<img src="\${thumbUrl}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">\` : \`<i class="fa-solid \${thumbUrl} text-gold"></i>\`;`
);

// 3. Fix thumbnail click update logic
content = content.replace(
    /\/\/ Update main image \(in a real app, this would change the image\)\s+mainImage\.innerHTML = `\$\{.*?\}`;/g,
    `// Update main image
            mainImage.innerHTML = (image.includes('/')) ? \`<img src="\${image}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">\` : \`<i class="fa-solid \${image} text-gold"></i>\`;`
);

// 4. Fix related product image
content = content.replace(
    /const iconClass = product\.category === 'hoodies' \? 'fa-vest' : 'fa-shirt';\s+productCard\.innerHTML = `[\s\S]*?\${.*?}[\s\S]*?`;/g,
    `const relImgUrl = (product.images && product.images[0]) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt');
                productCard.innerHTML = \`
                    <div class="related-product-image">
                        \${(relImgUrl.includes('/')) ? \`<img src="\${relImgUrl}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">\` : \`<i class="fa-solid \${relImgUrl} text-gold"></i>\`}
                    </div>
                    <h4 class="brand-font">\${product.name}</h4>
                    <p class="related-product-price">₹\${product.price.toLocaleString('en-IN')}</p>
                \`;`
);

// 5. Fix add to cart image
content = content.replace(
    /image: product\.category === 'hoodies' \? 'fa-vest' : 'fa-shirt',/g,
    `image: (product.images && product.images[0]) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt'),`
);

fs.writeFileSync(file, content);
console.log('Fixed product details JS rendering logic');
