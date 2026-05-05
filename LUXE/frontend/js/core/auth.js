// Navigation - Dynamic Login/Cart Display
// Shows/hides cart and login buttons based on login status

document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
});

function updateNavigation() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    const userEmail = sessionStorage.getItem('userEmail');
    const navLinks = document.querySelector('.nav-links');
    const cartBtn = document.querySelector('.cart-btn');
    const loginBtn = document.querySelector('a[href="login.html"]');

    if (isLoggedIn) {
        // User is logged in
        if (cartBtn) cartBtn.style.display = 'flex';

        if (loginBtn && !loginBtn.classList.contains('cart-btn')) {
            // Replace login with account/logout
            const accountContainer = document.createElement('div');
            accountContainer.className = 'nav-auth-container';
            const displayName = userEmail ? userEmail.split('@')[0] : 'User';

            accountContainer.innerHTML = `
                <span class="nav-user-email">${displayName}</span>
                <a href="#" id="logout-btn" class="nav-btn logout-btn">Logout</a>
            `;
            loginBtn.replaceWith(accountContainer);

            // Add logout event
            const logoutBtn = document.getElementById('logout-btn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    sessionStorage.clear();
                    window.location.reload();
                });
            }
        }
    } else {
        // User is NOT logged in
        if (cartBtn) cartBtn.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'flex';
    }
}
