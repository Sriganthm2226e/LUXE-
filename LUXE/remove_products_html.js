const fs = require('fs');
['frontend/pages/hoodies.html', 'frontend/pages/polos.html'].forEach(file => {
    let txt = fs.readFileSync(file, 'utf8');
    let startIdx = txt.indexOf('<div class="products-grid">');
    let endIdx = txt.indexOf('</section>', startIdx);
    
    if (startIdx !== -1 && endIdx !== -1) {
        let newTxt = txt.substring(0, startIdx) + '<div class="products-grid"></div>\n        </div>\n    </section>' + txt.substring(endIdx + '</section>'.length);
        fs.writeFileSync(file, newTxt);
        console.log('Fixed', file);
    } else {
        console.log('Could not find tags in', file);
    }
});
