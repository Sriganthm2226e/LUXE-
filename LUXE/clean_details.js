const fs = require('fs');
const file = 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js';
let lines = fs.readFileSync(file, 'utf8').split('\n');

const newDOMContentLoaded = [
'document.addEventListener(\'DOMContentLoaded\', () => {',
'    const urlParams = new URLSearchParams(window.location.search);',
'    const productId = urlParams.get(\'id\');',
'',
'    if (!productId) {',
'        const container = document.querySelector(\'.product-details-grid\') || document.body;',
'        container.innerHTML = `<div class="alert alert-danger m-5">Error: Product ID is missing. <a href="shop.html">Back to Shop</a></div>`;',
'        return;',
'    }',
'',
'    const apiUrl = (window.location.port === \'5500\' ? \'http://\' + window.location.hostname + \':8000\' : \'\') + \'/api/products/\' + productId;',
'    fetch(apiUrl)',
'        .then(response => {',
'            if (!response.ok) throw new Error(\'Product not found: \' + productId);',
'            return response.json();',
'        })',
'        .then(product => {',
'            loadProductDetails(product);',
'            setupEventListeners(product);',
'        })',
'        .catch(error => {',
'            console.error(\'Error fetching product:\', error);',
'            const container = document.querySelector(\'.product-details-grid\') || document.body;',
'            container.innerHTML = `<div class="alert alert-danger m-5">Error: ${error.message}. <a href="shop.html">Back to Shop</a></div>`;',
'        });',
'});'
];

// Replace first 37 lines
let remainingLines = lines.slice(37);
let finalContent = newDOMContentLoaded.concat(remainingLines).join('\n');

fs.writeFileSync(file, finalContent);
console.log('Cleaned up product details JS initialization');
