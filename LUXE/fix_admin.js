const fs = require('fs');
const path = require('path');
const dir = './frontend/admin';
const files = fs.readdirSync(dir);
files.forEach(file => {
    if (!file.endsWith('.html')) return;
    let p = path.join(dir, file);
    let content = fs.readFileSync(p, 'utf8');
    let newContent = content.replace('class="flex-grow-1 p-4"', 'class="flex-grow-1 p-4 admin-main-content"');
    if (content !== newContent) {
        fs.writeFileSync(p, newContent);
        console.log('Updated', file);
    }
});
