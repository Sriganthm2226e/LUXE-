document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        const container = document.querySelector('.product-details-grid') || document.body;
        container.innerHTML = `<div class="alert alert-danger m-5">Error: Product ID is missing. <a href="shop.html">Back to Shop</a></div>`;
        return;
    }

    const apiUrl = '' + '/api/products/' + productId;
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error('Product not found: ' + productId);
            return response.json();
        })
        .then(product => {
            loadProductDetails(product);
            setupEventListeners(product);
        })
        .catch(error => {
            console.error('Error fetching product:', error);
            const container = document.querySelector('.product-details-grid') || document.body;
            container.innerHTML = `<div class="alert alert-danger m-5">Error: ${error.message}. <a href="shop.html">Back to Shop</a></div>`;
        });
});

// Load all product details into the page
function loadProductDetails(product) {
    // Update page title
    document.title = `${product.name} | LUXE`;

    // Update breadcrumb
    document.getElementById('breadcrumb-category').textContent = (product.category ? product.category.charAt(0).toUpperCase() + product.category.slice(1) : 'Product');
    document.getElementById('breadcrumb-product').textContent = product.name;

    // Update product badge
    const badgeElement = document.getElementById('product-badge');
    if (product.badge) {
        badgeElement.textContent = product.badge;
        badgeElement.style.display = 'block';
    } else {
        badgeElement.style.display = 'none';
    }

    // Update main image
    const mainImage = document.getElementById('main-image');
    const mainImgUrl = (product.images && product.images.length > 0) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt');
    mainImage.innerHTML = (mainImgUrl.includes('/')) ? `<img src="${mainImgUrl}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">` : `<i class="fa-solid ${mainImgUrl} text-gold"></i>`;

    // Generate thumbnails
    const thumbnailGallery = document.getElementById('thumbnail-gallery');
    thumbnailGallery.innerHTML = '';
    (product.images || []).forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail' + (index === 0 ? ' active' : '');
        const thumbUrl = image;
        thumbnail.innerHTML = (thumbUrl.includes('/')) ? `<img src="${thumbUrl}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">` : `<i class="fa-solid ${thumbUrl} text-gold"></i>`;
        thumbnail.addEventListener('click', () => {
            // Update active thumbnail
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
            // Update main image
            mainImage.innerHTML = (image.includes('/')) ? `<img src="${image}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">` : `<i class="fa-solid ${image} text-gold"></i>`;
        });
        thumbnailGallery.appendChild(thumbnail);
    });

    // Update product name and description
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-description').textContent = product.full_desc;

    // Update rating
    updateRating(product.rating, product.review_count);

    // Update price
    document.getElementById('product-price').textContent = `₹${product.price.toLocaleString('en-IN')}`;

    // Generate size selector
    generateSizeSelector(product.sizes);

    // Generate color selector
    generateColorSelector(product.colors);

    // Generate features list
    generateFeaturesList(product.features);

    // Generate specifications table
    generateSpecifications(product.specifications);

    // Generate reviews
    generateReviews(product.reviews);

    // Load related products
    loadRelatedProducts(product.related_products);
}

// Update star rating display
function updateRating(rating, reviewCount) {
    const starsContainer = document.getElementById('product-stars');
    starsContainer.innerHTML = '';

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
        starsContainer.innerHTML += '<i class="fa-solid fa-star"></i>';
    }

    if (hasHalfStar) {
        starsContainer.innerHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsContainer.innerHTML += '<i class="fa-regular fa-star"></i>';
    }

    document.getElementById('rating-text').textContent = rating.toFixed(1);
    document.getElementById('review-count').textContent = `(${reviewCount} reviews)`;
}

// Generate size selector buttons
function generateSizeSelector(sizes) {
    const sizeSelector = document.getElementById('size-selector');
    sizeSelector.innerHTML = '';

    sizes.forEach((size, index) => {
        const sizeBtn = document.createElement('button');
        sizeBtn.className = 'size-btn' + (index === 0 ? ' active' : '');
        sizeBtn.textContent = size;
                sizeBtn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
            sizeBtn.classList.add('active');
        });
        sizeSelector.appendChild(sizeBtn);
    });
}

// Generate color selector buttons
function generateColorSelector(colors) {
    const colorSelector = document.getElementById('color-selector');
    colorSelector.innerHTML = '';

    const colorMap = {
        'red': '#ff0000', 'blue': '#0000ff', 'green': '#008000', 'black': '#000000',
        'white': '#ffffff', 'yellow': '#ffff00', 'gold': '#d4af37', 'silver': '#c0c0c0',
        'gray': '#808080', 'grey': '#808080', 'navy': '#000080', 'orange': '#ffa500',
        'pink': '#ffc0cb', 'purple': '#800080', 'maroon': '#800000', 'brown': '#a52a2a',
        'beige': '#f5f5dc', 'cream': '#fffdd0', 'tan': '#d2b48c', 'olive': '#808000',
        'teal': '#008080', 'charcoal': '#36454f'
    };

    (colors || []).forEach((color, index) => {
        const colorBtn = document.createElement('button');
        colorBtn.className = 'color-btn' + (index === 0 ? ' active' : '');
        colorBtn.title = color;

        const colorName = color.toLowerCase().trim();
        const hex = colorMap[colorName] || colorName;

        colorBtn.innerHTML = `<span class="color-swatch" style="background-color: ${hex};"></span><span class="color-name">${color}</span>`;
        
        colorBtn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
            colorBtn.classList.add('active');
        });
        colorSelector.appendChild(colorBtn);
    });
}

// Generate features list
function generateFeaturesList(features) {
    const featuresList = document.getElementById('features-list');
    featuresList.innerHTML = '';

    (features || []).forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fa-solid fa-check text-gold"></i> ${feature}`;
        featuresList.appendChild(li);
    });
}

// Generate specifications table
function generateSpecifications(specifications) {
    const specsTable = document.getElementById('specs-table');
    specsTable.innerHTML = '';

    for (const [key, value] of Object.entries(specifications)) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="spec-label">${key}</td>
            <td class="spec-value">${value}</td>
        `;
        specsTable.appendChild(row);
    }
}

// Generate reviews
function generateReviews(reviews) {
    const reviewsContainer = document.getElementById('reviews-container');
    reviewsContainer.innerHTML = '';

    if (reviews.length === 0) {
        reviewsContainer.innerHTML = '<p class="no-reviews">No reviews yet. Be the first to review this product!</p>';
        return;
    }

    reviews.forEach(review => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';

        const stars = generateStarHTML(review.rating);

        reviewCard.innerHTML = `
            <div class="review-header">
                <div class="review-author">
                    <i class="fa-solid fa-user-circle"></i>
                    <span class="author-name">${review.name}</span>
                </div>
                <div class="review-stars">${stars}</div>
            </div>
            <p class="review-date">${formatDate(review.date)}</p>
            <p class="review-comment">${review.comment}</p>
        `;

        reviewsContainer.appendChild(reviewCard);
    });
}

// Generate star HTML for reviews
function generateStarHTML(rating) {
    let stars = '';
    for (let i = 0; i < rating; i++) {
        stars += '<i class="fa-solid fa-star"></i>';
    }
    for (let i = rating; i < 5; i++) {
        stars += '<i class="fa-regular fa-star"></i>';
    }
    return stars;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// Load related products from API
function loadRelatedProducts(relatedProductIds) {
    const relatedProductsGrid = document.getElementById('related-products');
    if (!relatedProductsGrid) return;
    relatedProductsGrid.innerHTML = '';

    // Take up to 3 related products
    const idsToShow = (relatedProductIds || []).slice(0, 3);

    idsToShow.forEach(id => {
        const apiUrl = '' + `/api/products/${id}`;
        fetch(apiUrl)
            .then(response => response.json())
            .then(product => {
                const productCard = document.createElement('div');
                productCard.className = 'related-product-card';
                const relImgUrl = (product.images && product.images[0]) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt');
                productCard.innerHTML = `
                    <div class="related-product-image">
                        ${(relImgUrl.includes('/')) ? `<img src="${relImgUrl}" style="width:100%; height:100%; object-fit:cover; border-radius:5px;">` : `<i class="fa-solid ${relImgUrl} text-gold"></i>`}
                    </div>
                    <h4 class="brand-font">${product.name}</h4>
                    <p class="related-product-price">₹${product.price.toLocaleString('en-IN')}</p>
                `;

                productCard.addEventListener('click', () => {
                    window.location.href = `product-details.html?id=${product.id}`;
                });

                relatedProductsGrid.appendChild(productCard);
            })
            .catch(err => console.error('Error loading related product:', err));
    });
}

// Setup event listeners
function setupEventListeners(product) {
    // Quantity controls
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyInput = document.getElementById('quantity');

    qtyMinus.addEventListener('click', () => {
        const currentValue = parseInt(qtyInput.value);
        if (currentValue > 1) {
            qtyInput.value = currentValue - 1;
        }
    });

    qtyPlus.addEventListener('click', () => {
        const currentValue = parseInt(qtyInput.value);
        if (currentValue < 10) {
            qtyInput.value = currentValue + 1;
        }
    });

    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    addToCartBtn.addEventListener('click', () => {
        const selectedSize = document.querySelector('.size-btn.active')?.textContent;
        const selectedColor = document.querySelector('.color-btn.active')?.textContent;
        const quantity = parseInt(qtyInput.value);

        if (!selectedSize || !selectedColor) {
            alert('Please select size and color');
            return;
        }

        // Create product object for cart
        const cartProduct = {
            id: `${product.id}-${selectedSize}-${selectedColor}`, // Unique ID per size/color combo
            name: product.name,
            price: product.price,
            image: (product.images && product.images[0]) ? product.images[0] : (product.category === 'hoodies' ? 'fa-vest' : 'fa-shirt'),
            size: selectedSize,
            color: selectedColor,
            quantity: quantity
        };

        // Add to cart using Cart object
        if (typeof Cart !== 'undefined') {
            // Get existing cart
            let cart = Cart.getCart();

            // Check if this exact product (same size/color) exists
            const existingItem = cart.find(item => item.id === cartProduct.id);

            if (existingItem) {
                // Update quantity
                existingItem.quantity += quantity;
            } else {
                // Add new item
                cart.push(cartProduct);
            }

            // Save cart
            Cart.saveCart(cart);

            // Show success message
            alert(`✅ Added ${quantity} x ${product.name} (${selectedSize}, ${selectedColor}) to cart!`);
        } else {
            alert('❌ Cart system not loaded. Please refresh the page.');
        }
    });

    // Buy now button
    const buyNowBtn = document.getElementById('buy-now-btn');
    buyNowBtn.addEventListener('click', () => {
        const selectedSize = document.querySelector('.size-btn.active')?.textContent;
        const selectedColor = document.querySelector('.color-btn.active')?.textContent;

        if (!selectedSize || !selectedColor) {
            alert('Please select size and color');
            return;
        }

        // Add to cart and redirect to cart page
        addToCartBtn.click();
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 500);
    });

    // Tab switching
    const tabHeaders = document.querySelectorAll('.tab-header');
    const tabContents = document.querySelectorAll('.tab-content');

    tabHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const tabName = header.getAttribute('data-tab');

            // Remove active class from all headers and contents
            tabHeaders.forEach(h => h.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked header and corresponding content
            header.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });

    // Review form functionality
    setupReviewForm(product);
}

// Setup review form event listeners
function setupReviewForm(product) {
    const starRatingInput = document.getElementById('star-rating-input');
    const ratingLabel = document.getElementById('rating-label');
    const reviewRatingInput = document.getElementById('review-rating');
    const reviewNameInput = document.getElementById('review-name');
    const reviewCommentInput = document.getElementById('review-comment');
    const charCountSpan = document.getElementById('char-count');
    const reviewForm = document.getElementById('review-form');

    let selectedRating = 0;

    // Star rating interaction
    const stars = starRatingInput.querySelectorAll('i');

    stars.forEach((star, index) => {
        // Hover effect
        star.addEventListener('mouseenter', () => {
            stars.forEach((s, i) => {
                if (i <= index) {
                    s.classList.remove('fa-regular');
                    s.classList.add('fa-solid', 'hovered');
                } else {
                    if (!s.classList.contains('selected')) {
                        s.classList.remove('fa-solid', 'hovered');
                        s.classList.add('fa-regular');
                    }
                }
            });
        });

        // Click to select
        star.addEventListener('click', () => {
            selectedRating = index + 1;
            reviewRatingInput.value = selectedRating;

            stars.forEach((s, i) => {
                s.classList.remove('hovered');
                if (i < selectedRating) {
                    s.classList.remove('fa-regular');
                    s.classList.add('fa-solid', 'selected');
                } else {
                    s.classList.remove('fa-solid', 'selected');
                    s.classList.add('fa-regular');
                }
            });

            // Update label
            const ratingTexts = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
            ratingLabel.textContent = ratingTexts[selectedRating - 1];
            ratingLabel.style.color = '#d4af37';
        });
    });

    // Reset stars on mouse leave
    starRatingInput.addEventListener('mouseleave', () => {
        stars.forEach((s, i) => {
            s.classList.remove('hovered');
            if (i < selectedRating) {
                s.classList.remove('fa-regular');
                s.classList.add('fa-solid', 'selected');
            } else {
                s.classList.remove('fa-solid', 'selected');
                s.classList.add('fa-regular');
            }
        });
    });

    // Character counter for review comment
    reviewCommentInput.addEventListener('input', () => {
        const length = reviewCommentInput.value.length;
        charCountSpan.textContent = length;

        // Limit to 500 characters
        if (length > 500) {
            reviewCommentInput.value = reviewCommentInput.value.substring(0, 500);
            charCountSpan.textContent = 500;
        }

        // Change color when approaching limit
        if (length > 450) {
            charCountSpan.style.color = '#d4af37';
        } else {
            charCountSpan.style.color = '#666';
        }
    });

    // Form submission
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate rating
        if (selectedRating === 0) {
            alert('Please select a rating');
            return;
        }

        // Get form values
        const name = reviewNameInput.value.trim();
        const comment = reviewCommentInput.value.trim();

        if (!name || !comment) {
            alert('Please fill in all fields');
            return;
        }

        // Create new review object
        const newReview = {
            name: name,
            rating: selectedRating,
            date: new Date().toISOString().split('T')[0],
            comment: comment
        };

        // Add review to product data (in real app, this would be sent to server)
        (product.reviews || []).unshift(newReview); // Add to beginning of array
        product.reviewCount++;

        // Recalculate average rating
        const totalRating = (product.reviews || []).reduce((sum, review) => sum + review.rating, 0);
        product.rating = totalRating / (product.reviews || []).length;

        // Update rating display
        updateRating(product.rating, product.reviewCount);

        // Regenerate reviews
        generateReviews(product.reviews);

        // Show success message
        showSuccessMessage();

        // Reset form
        reviewForm.reset();
        selectedRating = 0;
        charCountSpan.textContent = '0';
        ratingLabel.textContent = 'Select a rating';
        ratingLabel.style.color = '#888';

        stars.forEach(s => {
            s.classList.remove('fa-solid', 'selected', 'hovered');
            s.classList.add('fa-regular');
        });

        // Scroll to reviews
        setTimeout(() => {
            document.querySelector('.reviews-heading').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 500);
    });
}

// Show success message after review submission
function showSuccessMessage() {
    const reviewsContainer = document.getElementById('reviews-container');

    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'review-success-message';
    successMessage.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <div>
            <strong>Thank you for your review!</strong>
            <p style="margin: 5px 0 0 0; font-size: 14px;">Your review has been submitted successfully.</p>
        </div>
    `;

    // Insert at the beginning of reviews container
    reviewsContainer.insertBefore(successMessage, reviewsContainer.firstChild);

    // Remove after 5 seconds
    setTimeout(() => {
        successMessage.style.opacity = '0';
        successMessage.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            successMessage.remove();
        }, 300);
    }, 5000);
}
