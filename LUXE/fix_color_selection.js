const fs = require('fs');
const path = 'c:/HOSTING/LUXE/LUXE/frontend/assets/js/pages/product-details.js';
let content = fs.readFileSync(path, 'utf8');

// The broken part around line 134
const brokenPart = `        sizeBtn.classList.add('active');
    featuresList.innerHTML = '';

    features.forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = \`<i class="fa-solid fa-check text-gold"></i> \${feature}\`;
        featuresList.appendChild(li);
    });
}

// Generate specifications table
function generateSpecifications(specifications) {`;

const fixedPart = `        sizeBtn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
            sizeBtn.classList.add('active');
        });
        sizeSelector.appendChild(sizeBtn);
    });
}

// Generate color selector buttons
function generateColorSelector(colors) {
    const colorSelector = document.getElementById('color-selector');
    colorSelector.innerHTML = '';

    const colorMap = {
        'red': '#ff0000', 'blue': '#0000ff', 'green': '#008000', 'black': '#000000',
        'white': '#ffffff', 'yellow': '#ffff00', 'gold': '#d4af37', 'silver': '#c0c0c0',
        'gray': '#808080', 'grey': '#808080', 'navy': '#000080', 'orange': '#ffa500',
        'pink': '#ffc0cb', 'purple': '#800080', 'maroon': '#800000', 'brown': '#a52a2a',
        'beige': '#f5f5dc', 'cream': '#fffdd0', 'tan': '#d2b48c', 'olive': '#808000',
        'teal': '#008080', 'charcoal': '#36454f'
    };

    (colors || []).forEach((color, index) => {
        const colorBtn = document.createElement('button');
        colorBtn.className = 'color-btn' + (index === 0 ? ' active' : '');
        colorBtn.title = color;

        const colorName = color.toLowerCase().trim();
        const hex = colorMap[colorName] || colorName;

        colorBtn.innerHTML = \`<span class="color-swatch" style="background-color: \${hex};"></span><span class="color-name">\${color}</span>\`;
        
        colorBtn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
            colorBtn.classList.add('active');
        });
        colorSelector.appendChild(colorBtn);
    });
}

// Generate features list
function generateFeaturesList(features) {
    const featuresList = document.getElementById('features-list');
    featuresList.innerHTML = '';

    (features || []).forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = \`<i class="fa-solid fa-check text-gold"></i> \${feature}\`;
        featuresList.appendChild(li);
    });
}

// Generate specifications table
function generateSpecifications(specifications) {`;

// We need to find where it starts being broken.
// Let's use a simpler replace if possible.
// Looking at the view_file output:
// 132:         sizeBtn.addEventListener('click', () => {
// 133:             document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
// 134:             sizeBtn.classList.add('active');
// 135:     featuresList.innerHTML = '';

// So we start from line 132 or so.
content = content.replace(/sizeBtn\.addEventListener\('click', \(\) => \{\s*document\.querySelectorAll\('\.size-btn'\)\.forEach\(btn => btn\.classList\.remove\('active'\)\);\s*sizeBtn\.classList\.add\('active'\);\s*featuresList\.innerHTML = '';[\s\S]*?function generateSpecifications\(specifications\) \{/, fixedPart);

fs.writeFileSync(path, content);
console.log('Fixed product-details.js structure and added color swatches');
