// Product Page - Dynamic product loading and Cart Functionality
document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;

    // Determine category from page title or URL
    let category = '';
    if (window.location.pathname.includes('hoodies')) category = 'hoodies';
    else if (window.location.pathname.includes('polos')) category = 'polos';

    // Fetch products from API
    const apiUrl = '' + `/api/products?category=${category}`;
    fetch(apiUrl)
        .then(response => response.json())
        .then(products => {
            renderProducts(products);
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            // Fallback to existing products if API fails (optional, but good for stability)
        });

    function renderProducts(products) {
        if (products.length === 0) {
            productsGrid.innerHTML = '<p class="text-center" style="width: 100%; padding: 40px;">No products found in this category.</p>';
            return;
        }

        productsGrid.innerHTML = '';
        products.forEach(product => {
            const productItem = document.createElement('div');
            productItem.className = 'product-item reveal active';
            productItem.innerHTML = `
                <div class="product-image-wrapper">
                    <div class="product-image">
                        ${(product.images && product.images[0] && product.images[0].includes("/")) ? `<img src="${product.images[0]}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">` : `<i class="fa-solid ${product.images && product.images[0] ? product.images[0] : 'fa-vest'} text-gold"></i>`}
                    </div>
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                </div>
                <div class="product-details">
                    <h3 class="brand-font">${product.name}</h3>
                    <p class="product-desc">${product.short_desc}</p>
                    <div class="product-meta">
                        <span class="product-price">₹${product.price.toLocaleString()}</span>
                        <button class="btn-add-cart" data-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            `;

            // Add click event for navigation
            productItem.addEventListener('click', (e) => {
                if (e.target.classList.contains('btn-add-cart')) return;
                window.location.href = `product-details.html?id=${product.id}`;
            });

            // Add to cart event
            const addBtn = productItem.querySelector('.btn-add-cart');
            addBtn.addEventListener('click', (e) => {
                e.stopPropagation();

                const cartProduct = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.images[0]
                };

                if (typeof Cart !== 'undefined') {
                    Cart.addItem(cartProduct);
                    addBtn.textContent = 'Added!';
                    addBtn.style.background = '#4CAF50';
                    setTimeout(() => {
                        addBtn.textContent = 'Add to Cart';
                        addBtn.style.background = '';
                    }, 1500);
                }
            });

            productsGrid.appendChild(productItem);
        });
    }
});
