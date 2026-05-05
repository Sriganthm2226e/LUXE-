// LUXE Frontend Configuration
// Update this file with your backend API URL

const CONFIG = {
    // Backend API Configuration
    API_BASE_URL: '',

    // API Endpoints
    ENDPOINTS: {
        // Authentication
        SIGNUP: '/api/auth/signup',
        LOGIN: '/api/auth/login',

        // Products
        PRODUCTS: '/api/products',
        PRODUCT_DETAIL: '/api/products',  // append /{id}

        // Orders
        ORDERS: '/api/orders',

        // Contact
        CONTACT: '/api/contact'
    },

    // Session Storage Keys
    STORAGE_KEYS: {
        IS_LOGGED_IN: 'isLoggedIn',
        USER_EMAIL: 'userEmail',
        ACCESS_TOKEN: 'accessToken',
        USER_NAME: 'userName',
        USER_ID: 'userId'
    },

    // Production Mode
    // Set to true when deploying to production
    PRODUCTION: false,

    // Production API URL (update when deploying)
    PRODUCTION_API_URL: 'https://api.yourdomain.com'
};

// Get the appropriate API URL based on environment
CONFIG.getApiUrl = function () {
    return this.PRODUCTION ? this.PRODUCTION_API_URL : this.API_BASE_URL;
};

// Get full endpoint URL
CONFIG.getEndpoint = function (endpointKey) {
    return this.getApiUrl() + this.ENDPOINTS[endpointKey];
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
