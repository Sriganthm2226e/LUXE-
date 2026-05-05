const fs = require('fs');
const filesToFix = [
    {
        file: 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/data/product-loader.js',
        search: /<i class="fa-solid \$\{product\.images\[0\]\} text-gold"><\/i>/g,
        replace: '${(product.images && product.images[0] && product.images[0].includes("/")) ? `<img src="${product.images[0]}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">` : `<i class="fa-solid ${product.images && product.images[0] ? product.images[0] : \'fa-vest\'} text-gold"></i>`}'
    },
    {
        file: 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/cart-page.js',
        search: /<i class="fa-solid \$\{item\.image\} text-gold"><\/i>/g,
        replace: '${(item.image && item.image.includes("/")) ? `<img src="${item.image}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">` : `<i class="fa-solid ${item.image || \'fa-vest\'} text-gold"></i>`}'
    },
    {
        file: 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js',
        search: /<i class="fa-solid \$\{iconClass\} text-gold"><\/i>/g,
        replace: '${(iconClass && iconClass.includes("/")) ? `<img src="${iconClass}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">` : `<i class="fa-solid ${iconClass || \'fa-vest\'} text-gold"></i>`}'
    }
];

filesToFix.forEach(f => {
    let content = fs.readFileSync(f.file, 'utf8');
    content = content.replace(f.search, f.replace);
    fs.writeFileSync(f.file, content);
    console.log('Fixed', f.file);
});
