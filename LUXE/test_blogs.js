const { Blog } = require('./backend/app/models');
const { sequelize } = require('./backend/app/database');

async function checkBlogs() {
    try {
        const blogs = await Blog.findAll();
        console.log('Total blogs found:', blogs.length);
        if (blogs.length > 0) {
            console.log('Blog title:', blogs[0].title);
        }
    } catch (e) {
        console.error('Error checking blogs:', e);
    } finally {
        await sequelize.close();
    }
}

checkBlogs();
