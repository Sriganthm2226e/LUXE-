document.addEventListener('DOMContentLoaded', () => {

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Navbar Background Change on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    if(mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            const isActive = navLinks.classList.contains('active');
            const icon = mobileMenu.querySelector('i');
            
            if(isActive) {
                navLinks.classList.remove('active');
                navLinks.style.setProperty('display', 'none', 'important');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                navLinks.classList.add('active');
                navLinks.style.setProperty('display', 'flex', 'important');
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }
});

// Global Search Logic
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('global-search');
    const resultsPanel = document.getElementById('search-results');
    let debounceTimer;

    if (searchInput && resultsPanel) {
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            const query = e.target.value.trim();

            if (query.length < 2) {
                resultsPanel.innerHTML = '';
                resultsPanel.classList.remove('active');
                return;
            }

            debounceTimer = setTimeout(async () => {
                try {
                    const baseUrl = '';
                    const res = await fetch(`${baseUrl}/api/products/search?q=${encodeURIComponent(query)}`);
                    const products = await res.json();

                    if (products.length > 0) {
                        resultsPanel.innerHTML = products.map(p => {
                            const imgUrl = (p.images && p.images[0]) ? p.images[0] : (p.category === 'hoodies' ? 'fa-vest' : 'fa-shirt');
                            const thumb = imgUrl.includes('/') 
                                ? `<img src="${imgUrl}" style="width: 40px; height: 40px; border-radius: 5px; object-fit: cover; margin-right: 15px;">` 
                                : `<i class="fa-solid ${imgUrl} text-gold" style="font-size: 20px; margin-right: 15px;"></i>`;
                            
                            return `
                                <a href="product-details.html?id=${p.id}" class="search-item">
                                    ${thumb}
                                    <div class="search-item-info">
                                        <span class="search-item-name">${p.name}</span>
                                        <span class="search-item-price">₹${p.price.toLocaleString()}</span>
                                    </div>
                                </a>
                            `;
                        }).join('');
                        resultsPanel.classList.add('active');
                    } else {
                        resultsPanel.innerHTML = '<div style="color: grey; padding: 10px; text-align: center;">No products found</div>';
                        resultsPanel.classList.add('active');
                    }
                } catch (err) {
                    console.error("Search error:", err);
                }
            }, 300);
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !resultsPanel.contains(e.target)) {
                resultsPanel.classList.remove('active');
            }
        });
    }
});

