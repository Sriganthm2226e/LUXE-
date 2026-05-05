document.addEventListener('DOMContentLoaded', () => {
    // Local observer to handle reveal animations regardless of main.js
    const localObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    loadBlogs(localObserver);
});

async function loadBlogs(observer) {
    const journalGrid = document.getElementById('journal-grid');
    if (!journalGrid) return;

    try {
        const baseUrl = '';

        console.log('Fetching from:', `${baseUrl}/api/blogs`);
        const res = await fetch(`${baseUrl}/api/blogs`);
        
        if (!res.ok) {
            throw new Error(`Server error: ${res.status}`);
        }

        const blogs = await res.json();

        if (!blogs || blogs.length === 0) {
            journalGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 100px 20px;">
                    <i class="fa-solid fa-book-open" style="font-size: 3rem; color: #333; margin-bottom: 20px; display: block;"></i>
                    <p style="color: #888; font-size: 1.2rem;">No journal posts found yet. Check back soon!</p>
                </div>
            `;
            return;
        }

        journalGrid.innerHTML = blogs.map((blog) => {
            const date = new Date(blog.created_at).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // FIXED IMAGE PATH: Use as-is if it starts with http or already has a path.
            let imageUrl = blog.image;
            if (imageUrl && !imageUrl.startsWith('http')) {
                // Image is now in root uploads/
                imageUrl = imageUrl.replace('../assets/uploads/', 'uploads/');
            }

            const coverImage = imageUrl 
                ? `<img src="${imageUrl}" class="blog-img" onerror="this.parentElement.innerHTML='<i class=\'fa-solid fa-image\' style=\'opacity:0.2\'></i>'">` 
                : '<i class="fa-solid fa-newspaper text-gold"></i>';

            return `
                <article class="journal-post reveal">
                    <div class="post-image">
                        ${coverImage}
                        <div class="post-category">Journal</div>
                    </div>
                    <div class="post-content">
                        <div class="post-meta">
                            <span><i class="fa-solid fa-calendar"></i> ${date}</span>
                            <span><i class="fa-solid fa-user"></i> ${blog.author || 'LUXE Team'}</span>
                        </div>
                        <h2 class="brand-font">${blog.title}</h2>
                        <p class="post-excerpt">${truncateContent(blog.content, 150)}</p>
                        <a href="blog-details.html?id=${blog.id}" class="read-more">Read More <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </article>
            `;
        }).join('');

        // Trigger reveal for the new elements
        document.querySelectorAll('.journal-post.reveal').forEach(el => {
            observer.observe(el);
            // Fallback: If for some reason observer fails after 1s, just show it
            setTimeout(() => el.classList.add('active'), 1000);
        });

    } catch (error) {
        console.error('Error loading blogs:', error);
        journalGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 100px 20px;">
                <p style="color: #ff4444;">Failed to connect to the store. Please refresh the page.</p>
                <small style="color: #555;">(Error: ${error.message})</small>
            </div>
        `;
    }
}

function truncateContent(html, length) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const text = tmp.textContent || tmp.innerText || "";
    if (text.length <= length) return text;
    return text.substring(0, length).trim() + "...";
}
