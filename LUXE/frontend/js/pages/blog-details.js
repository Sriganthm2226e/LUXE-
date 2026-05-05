document.addEventListener('DOMContentLoaded', () => {
    loadBlogDetails();
});

async function loadBlogDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const blogId = urlParams.get('id');

    if (!blogId) {
        window.location.href = 'journal.html';
        return;
    }

    const header = document.getElementById('blog-header-content');
    const mainImage = document.getElementById('blog-main-image');
    const fullContent = document.getElementById('blog-full-content');

    try {
        const baseUrl = '';

        const res = await fetch(`${baseUrl}/api/blogs/${blogId}`);
        if (!res.ok) throw new Error('Post not found');
        
        const blog = await res.json();

        const date = new Date(blog.created_at).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Set Header
        header.innerHTML = `
            <div class="blog-breadcrumb mb-3">
                <a href="journal.html" class="text-gold" style="text-decoration:none;">Journal</a> / ${blog.title}
            </div>
            <h1 class="brand-font" style="font-size: 3rem; margin-bottom: 20px;">${blog.title}</h1>
            <div class="post-meta" style="font-size: 1.1rem; color: #888; display:flex; gap:20px;">
                <span><i class="fa-solid fa-calendar text-gold me-2"></i> ${date}</span>
                <span><i class="fa-solid fa-user text-gold me-2"></i> Posted by ${blog.author || 'LUXE Team'}</span>
            </div>
        `;

        // Set Image (if exists)
        if (blog.image) {
            mainImage.innerHTML = `
                <div style="width: 100%; max-height: 600px; margin: 40px 0; border-radius: 20px; overflow: hidden; border: 1px solid #222;">
                    <img src="${blog.image}" style="width: 100%; height: auto; display: block;" onerror="this.style.display='none'">
                </div>
            `;
        }

        // Set Full Content
        fullContent.innerHTML = `
            <div class="blog-full-text" style="font-size: 1.1rem; line-height: 1.8; color: #ccc;">
                ${blog.content}
            </div>
        `;

        // Force visibility
        [header, mainImage, fullContent].forEach(el => {
            el.classList.add('active');
            el.style.opacity = '1';
        });

        document.title = `${blog.title} | LUXE Journal`;

    } catch (error) {
        console.error('Error:', error);
        header.innerHTML = '<h1 class="text-danger">Error loading blog post. Please return to the journal.</h1>';
    }
}
