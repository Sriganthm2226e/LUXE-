const fs = require('fs');
const path = 'c:/HOSTING/LUXE/LUXE/frontend/pages/index.html';
let content = fs.readFileSync(path, 'utf8');

const insertAfter = `    </header>`;
const promoSection = `

    <!-- ═══ DYNAMIC PROMOTIONS SECTION (Managed via Admin) ═══ -->
    <section id="promotions-section" style="display:none; padding: 0;"></section>`;

content = content.replace(insertAfter, insertAfter + promoSection);

// Also add the promo.js script before closing </body>
content = content.replace(
    `    <script src="../assets/js/pages/cart.js"></script>`,
    `    <script src="../assets/js/pages/promotions.js"></script>\n    <script src="../assets/js/pages/cart.js"></script>`
);

fs.writeFileSync(path, content, 'utf8');
console.log('Done! Lines:', content.split('\n').length);
