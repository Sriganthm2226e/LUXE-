const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    if (!fs.existsSync(dir)) return results;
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

const files = walk(path.join(__dirname, 'frontend'));
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Convert $10 to ₹10
    let replaced = content.replace(/\$([0-9]+)/g, '₹$1');
    // Convert >$< to >₹<
    replaced = replaced.replace(/>\s*\$\s*</g, '>₹<');
    // Convert >$ to >₹
    replaced = replaced.replace(/>\$/g, '>₹');
    // Convert $${ (template literals) 
    replaced = replaced.replace(/\$\$\{/g, '₹${');
    // Convert '$' to '₹'
    replaced = replaced.replace(/'\$'/g, "'₹'");
    // Convert "$ " to "₹ "
    replaced = replaced.replace(/"\$ "/g, '"₹ "');
    // In product price texts
    replaced = replaced.replace(/\$ \$\{/g, '₹ ${');

    if (content !== replaced) {
        fs.writeFileSync(file, replaced);
        console.log('Updated: ' + file);
    }
});
