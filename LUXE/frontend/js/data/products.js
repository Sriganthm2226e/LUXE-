// Product Database - Complete product information for LUXE store
// This is now dynamically fetched. Empty fallback.

const PRODUCTS = {};

// Helper function to get product by ID
function getProductById(productId) {
    return PRODUCTS[productId] || null;
}

// Helper function to get all products by category
function getProductsByCategory(category) {
    return Object.values(PRODUCTS).filter(product => product.category === category);
}

// Helper function to get related products
function getRelatedProducts(productId) {
    const product = PRODUCTS[productId];
    if (!product || !product.relatedProducts) return [];

    return product.relatedProducts.map(id => PRODUCTS[id]).filter(p => p !== undefined);
}
