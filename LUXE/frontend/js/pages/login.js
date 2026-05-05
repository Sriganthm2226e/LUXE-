// Login Form Handler
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Simple backend validation
        if (email && password) {
            const apiUrl = '' + '/api/auth/login';
            fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                }),
            })
                .then(response => {
                    if (!response.ok) {
                        return response.json().then(err => { throw new Error(err.detail || 'Login failed'); });
                    }
                    return response.json();
                })
                .then(data => {
                    // Store login status and token in sessionStorage
                    sessionStorage.setItem('isLoggedIn', 'true');
                    sessionStorage.setItem('userEmail', data.user.email);
                    sessionStorage.setItem('userName', data.user.full_name);
                    sessionStorage.setItem('userId', data.user.id);
                    sessionStorage.setItem('accessToken', data.access_token);

                    // Show success message
                    alert(`✅ Login successful! Welcome back, ${data.user.full_name}!`);

                    // Redirect to landing page (index.html)
                    window.location.href = 'index.html';
                })
                .catch(error => {
                    alert('❌ Error: ' + error.message);
                });
        } else {
            alert('❌ Please enter both email and password.');
        }
    });

    // Forgot Password Handler
    const forgotPassword = document.querySelector('.forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', (e) => {
            e.preventDefault();
            alert('🔐 Password reset functionality will be available soon. For now, you can use any email and password to login.');
        });
    }
});
