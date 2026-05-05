const fs = require('fs');
const path = require('path');
function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory() && !file.includes('node_modules')) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.html') || file.endsWith('.js')) {
            results.push(file);
        }
    });
    return results;
}
const files = walk('./frontend');
files.forEach(file => {
    let text = fs.readFileSync(file, 'utf8');
    let newText = text.replace(/₹\{/g, '${');
    if(newText !== text) {
        fs.writeFileSync(file, newText);
        console.log('Fixed:', file);
    }
});
