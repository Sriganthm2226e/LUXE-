// LUXE Signup Page - CAPTCHA System
// Generates and validates CAPTCHA with 15 different styles

let currentCaptcha = '';
const captchaCanvas = document.getElementById('captchaCanvas');
const captchaInput = document.getElementById('captchaInput');
const refreshBtn = document.getElementById('refreshCaptcha');
const signupForm = document.getElementById('signupForm');

// Set canvas size
captchaCanvas.width = 200;
captchaCanvas.height = 60;

// 15 Different CAPTCHA Styles
const captchaStyles = [
    // Style 1: Classic with noise
    (ctx, text) => {
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, 250, 80);

        // Add noise
        for (let i = 0; i < 100; i++) {
            ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.3)`;
            ctx.fillRect(Math.random() * 250, Math.random() * 80, 2, 2);
        }

        // Draw text
        ctx.font = 'bold 32px Arial';
        ctx.fillStyle = '#d4af37';
        ctx.fillText(text, 50, 50);
    },

    // Style 2: Wavy text
    (ctx, text) => {
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 30px Courier New';
        for (let i = 0; i < text.length; i++) {
            const x = 30 + i * 30;
            const y = 45 + Math.sin(i) * 10;
            ctx.fillStyle = `hsl(${45 + i * 10}, 70%, 50%)`;
            ctx.fillText(text[i], x, y);
        }
    },

    // Style 3: Strikethrough lines
    (ctx, text) => {
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 36px Georgia';
        ctx.fillStyle = '#f3e5ab';
        ctx.fillText(text, 40, 50);

        // Random lines
        for (let i = 0; i < 5; i++) {
            ctx.strokeStyle = `rgba(212, 175, 55, ${Math.random() * 0.5})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, Math.random() * 80);
            ctx.lineTo(250, Math.random() * 80);
            ctx.stroke();
        }
    },

    // Style 4: Rotated characters
    (ctx, text) => {
        ctx.fillStyle = '#0d0d0d';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 32px Verdana';
        for (let i = 0; i < text.length; i++) {
            ctx.save();
            ctx.translate(40 + i * 35, 45);
            ctx.rotate((Math.random() - 0.5) * 0.4);
            ctx.fillStyle = '#d4af37';
            ctx.fillText(text[i], 0, 0);
            ctx.restore();
        }
    },

    // Style 5: Gradient background
    (ctx, text) => {
        const gradient = ctx.createLinearGradient(0, 0, 250, 80);
        gradient.addColorStop(0, '#1a1a1a');
        gradient.addColorStop(1, '#0a0a0a');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 34px Impact';
        ctx.fillStyle = '#f3e5ab';
        ctx.strokeStyle = '#aa8c2c';
        ctx.lineWidth = 1;
        ctx.strokeText(text, 45, 50);
        ctx.fillText(text, 45, 50);
    },

    // Style 6: Dotted pattern
    (ctx, text) => {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 250, 80);

        // Dots
        for (let i = 0; i < 150; i++) {
            ctx.fillStyle = `rgba(212, 175, 55, ${Math.random() * 0.3})`;
            ctx.beginPath();
            ctx.arc(Math.random() * 250, Math.random() * 80, 2, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = 'bold 36px Tahoma';
        ctx.fillStyle = '#d4af37';
        ctx.fillText(text, 50, 50);
    },

    // Style 7: Shadow effect
    (ctx, text) => {
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 38px Arial';
        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillText(text, 52, 52);
        // Main text
        ctx.fillStyle = '#f3e5ab';
        ctx.fillText(text, 50, 50);
    },

    // Style 8: Distorted grid
    (ctx, text) => {
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, 250, 80);

        // Grid
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 250; i += 20) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, 80);
            ctx.stroke();
        }

        ctx.font = 'bold 32px Courier';
        ctx.fillStyle = '#d4af37';
        ctx.fillText(text, 55, 48);
    },

    // Style 9: Blur effect simulation
    (ctx, text) => {
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 34px Times New Roman';
        // Multiple layers for blur
        ctx.fillStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.fillText(text, 48, 48);
        ctx.fillText(text, 52, 52);
        ctx.fillStyle = '#d4af37';
        ctx.fillText(text, 50, 50);
    },

    // Style 10: Colorful characters
    (ctx, text) => {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 36px Arial';
        const colors = ['#d4af37', '#f3e5ab', '#aa8c2c', '#cfc09f', '#ffecb3'];
        for (let i = 0; i < text.length; i++) {
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillText(text[i], 35 + i * 32, 50);
        }
    },

    // Style 11: Diagonal stripes
    (ctx, text) => {
        ctx.fillStyle = '#0d0d0d';
        ctx.fillRect(0, 0, 250, 80);

        // Stripes
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
        ctx.lineWidth = 3;
        for (let i = -80; i < 250; i += 15) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 80, 80);
            ctx.stroke();
        }

        ctx.font = 'bold 34px Helvetica';
        ctx.fillStyle = '#f3e5ab';
        ctx.fillText(text, 48, 50);
    },

    // Style 12: Outlined text
    (ctx, text) => {
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 40px Arial';
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 3;
        ctx.strokeText(text, 45, 52);
        ctx.fillStyle = '#0a0a0a';
        ctx.fillText(text, 45, 52);
    },

    // Style 13: Random circles
    (ctx, text) => {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 250, 80);

        // Circles
        for (let i = 0; i < 30; i++) {
            ctx.strokeStyle = `rgba(212, 175, 55, ${Math.random() * 0.3})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(Math.random() * 250, Math.random() * 80, Math.random() * 20, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.font = 'bold 34px Verdana';
        ctx.fillStyle = '#d4af37';
        ctx.fillText(text, 50, 50);
    },

    // Style 14: Pixelated effect
    (ctx, text) => {
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, 250, 80);

        // Pixels
        for (let i = 0; i < 100; i++) {
            ctx.fillStyle = `rgba(${Math.random() * 100}, ${Math.random() * 100}, ${Math.random() * 100}, 0.3)`;
            ctx.fillRect(Math.random() * 250, Math.random() * 80, 4, 4);
        }

        ctx.font = 'bold 36px Courier New';
        ctx.fillStyle = '#f3e5ab';
        ctx.fillText(text, 45, 50);
    },

    // Style 15: Glowing effect
    (ctx, text) => {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 250, 80);

        ctx.font = 'bold 38px Arial';
        ctx.shadowColor = '#d4af37';
        ctx.shadowBlur = 15;
        ctx.fillStyle = '#f3e5ab';
        ctx.fillText(text, 48, 50);
        ctx.shadowBlur = 0;
    }
];

// Generate random CAPTCHA text
function generateCaptchaText() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Removed confusing characters
    let text = '';
    for (let i = 0; i < 6; i++) {
        text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return text;
}

// Draw CAPTCHA
function drawCaptcha() {
    currentCaptcha = generateCaptchaText();
    const ctx = captchaCanvas.getContext('2d');

    // Select random style
    const randomStyle = captchaStyles[Math.floor(Math.random() * captchaStyles.length)];
    randomStyle(ctx, currentCaptcha);

    console.log('CAPTCHA:', currentCaptcha); // For testing - remove in production
}

// Refresh CAPTCHA
refreshBtn.addEventListener('click', () => {
    drawCaptcha();
    captchaInput.value = '';

    // Animation
    captchaCanvas.style.transform = 'scale(0.95)';
    setTimeout(() => {
        captchaCanvas.style.transform = 'scale(1)';
    }, 100);
});

// Form validation
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const enteredCaptcha = captchaInput.value.toUpperCase().trim();

    if (enteredCaptcha !== currentCaptcha) {
        alert('❌ CAPTCHA verification failed. Please try again.');
        drawCaptcha();
        captchaInput.value = '';
        return;
    }

    // Validate password match
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Validate password length
    if (password.length < 8) {
        alert('❌ Password must be at least 8 characters long!');
        return;
    }

    if (password.length > 15) {
        alert('❌ Password cannot be longer than 15 characters!');
        return;
    }

    if (password !== confirmPassword) {
        alert('❌ Passwords do not match!');
        return;
    }

    // Success - Store login session and redirect to shop
    const email = document.getElementById('email').value;
    const fullName = document.getElementById('fullname').value;

    // Send data to backend
    const apiUrl = '' + '/api/auth/signup';
    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            full_name: fullName,
            password: password
        }),
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.detail || 'Signup failed'); });
            }
            return response.json();
        })
        .then(data => {
            // Store limited session data if needed, or clear it to force fresh login
            // For now, let's keep the token but redirect to login so they can verify credentials manually if desired,
            // or we can treat this as "Account Created" and ask them to login.
            // Based on user request: "move to the next login page"

            alert(`✅ Account created successfully! Please login with your new credentials.`);
            window.location.href = 'login.html';
        })
        .catch(error => {
            alert('❌ Error: ' + error.message);
            drawCaptcha();
            captchaInput.value = '';
        });
});

// Initialize CAPTCHA on page load
window.addEventListener('load', () => {
    drawCaptcha();
});
