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
htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let newContent = content.replace(/main\.css/g, `main.css?v=${Date.now()}`)
                            .replace(/main\.js/g, `main.js?v=${Date.now()}`);
    if (content !== newContent) {
        fs.writeFileSync(file, newContent);
        console.log('Cache busted:', file);
    }
});
