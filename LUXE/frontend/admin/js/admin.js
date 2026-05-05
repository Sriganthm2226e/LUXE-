const token = sessionStorage.getItem('adminToken');
if (!token && !window.location.pathname.includes('login.html')) {
    window.location.href = 'login.html';
}

function getApiUrl(path) {
    if (path.startsWith('http')) return path;
    if (path.startsWith('/')) return path;
    // For asset paths like 'uploads/...' we want them to be root-relative
    if (path.startsWith('uploads/') || path.startsWith('js/') || path.startsWith('css/')) {
        return '/' + path;
    }
    return path;
}

function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

function logout() {
    sessionStorage.removeItem('adminToken');
    window.location.href = 'login.html';
}

function injectSidebar() {
    const sidebarHTML = `
    <style>
        .admin-sidebar { width: 250px; min-height: 100vh; }
        .admin-main-content { flex-grow: 1; padding: 1.5rem; overflow-y: auto; height: 100vh; }
        @media (max-width: 768px) {
            body.d-flex { flex-direction: column !important; }
            .admin-sidebar { width: 100%; min-height: auto; flex-direction: row !important; flex-wrap: wrap; padding: 1rem !important; }
            .admin-sidebar hr { display: none; }
            .admin-sidebar ul { flex-direction: row !important; flex-wrap: wrap; justify-content: center; width: 100%; gap: 5px; }
            .admin-sidebar button { margin-top: 10px !important; }
            .admin-main-content { height: auto; overflow-y: visible; }
        }
    </style>
    <div class="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark admin-sidebar">
        <a href="dashboard.html" class="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
            <span class="fs-4">LUXE Admin</span>
        </a>
        <hr>
        <ul class="nav nav-pills flex-column mb-auto">
            <li class="nav-item"><a href="dashboard.html" class="nav-link text-white">Dashboard</a></li>
            <li><a href="products.html" class="nav-link text-white">Products</a></li>
            <li><a href="orders.html" class="nav-link text-white">Orders</a></li>
            <li><a href="customers.html" class="nav-link text-white">Customers</a></li>
            <li><a href="messages.html" class="nav-link text-white">Messages</a></li>
            <li><a href="blog.html" class="nav-link text-white">Blog</a></li>
            <li><a href="promotions.html" class="nav-link text-white" style="color:#d4af37 !important;">🎯 Promotions</a></li>
        </ul>
        <hr>
        <button onclick="logout()" class="btn btn-outline-light w-100 mt-auto">Logout</button>
    </div>
    `;
    const container = document.getElementById('sidebar-container');
    if (container) {
        container.innerHTML = sidebarHTML;
    }
}

document.addEventListener("DOMContentLoaded", injectSidebar);
