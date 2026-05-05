const fs = require('fs');
const path = require('path');

// 1. Update HTML files
function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory() && !file.includes('node_modules') && !file.includes('admin')) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.html')) {
            results.push(file);
        }
    });
    return results;
}

const htmlFiles = walk('./frontend');
htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (!content.includes('class="menu-toggle"')) {
        let newContent = content.replace('<div class="nav-links">', '<div class="menu-toggle" id="mobile-menu"><i class="fa-solid fa-bars"></i></div>\n            <div class="nav-links" id="nav-links">');
        if (content !== newContent) {
            fs.writeFileSync(file, newContent);
            console.log('Added hamburger to:', file);
        }
    }
});

// 2. Update CSS
const cssFile = './frontend/assets/css/main.css';
let css = fs.readFileSync(cssFile, 'utf8');

// Remove my previous messy nav-links CSS
css = css.replace('.nav-links { display: none; } /* Could add a hamburger menu, but for simplicity hide or stack */\n  .nav-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin-top: 10px; }', '');

// Add hamburger styles
const hamburgerStyles = `
/* HAMBURGER MENU STYLES */
.menu-toggle {
    display: none;
    color: var(--gold-primary);
    font-size: 1.8rem;
    cursor: pointer;
    z-index: 1001;
}

@media (max-width: 900px) {
    .menu-toggle {
        display: block;
        position: absolute;
        right: 20px;
        top: 20px;
    }
    
    .navbar .container {
        align-items: flex-start;
    }

    .nav-links {
        display: none !important;
        flex-direction: column;
        width: 100%;
        position: absolute;
        top: 70px;
        left: 0;
        background: rgba(10, 10, 10, 0.98);
        padding: 20px 0;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);
        border: 1px solid rgba(212, 175, 55, 0.2);
        z-index: 1000;
        gap: 10px;
        animation: fadeDown 0.3s ease-out forwards;
    }

    .nav-links.active {
        display: flex !important;
    }

    .nav-btn {
        width: 80%;
        text-align: center;
        font-size: 1rem !important;
        padding: 1rem !important;
    }
}

@keyframes fadeDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}
`;

if (!css.includes('.menu-toggle {')) {
    fs.writeFileSync(cssFile, css + hamburgerStyles);
    console.log('Appended hamburger CSS');
}

// 3. Update main.js
const jsFile = './frontend/assets/js/core/main.js';
let jsContent = fs.readFileSync(jsFile, 'utf8');
if (!jsContent.includes('mobile-menu')) {
    const jsAdd = `
// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    if(mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenu.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
});
`;
    fs.appendFileSync(jsFile, jsAdd);
    console.log('Appended toggle JS');
}
