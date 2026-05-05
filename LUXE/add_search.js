const fs = require('fs');
const path = require('path');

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
const searchHTML = `
            <div class="search-container">
                <i class="fa-solid fa-magnifying-glass search-icon"></i>
                <input type="text" class="search-input" id="global-search" placeholder="Search products...">
                <div class="search-results" id="search-results"></div>
            </div>`;

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (!content.includes('id="global-search"')) {
        // Insert after logo or inside nav-links
        let newContent = content.replace('<div class="nav-links"', searchHTML + '\n            <div class="nav-links"');
        if (content !== newContent) {
            fs.writeFileSync(file, newContent);
            console.log('Added search to:', file);
        }
    }
});
