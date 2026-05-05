const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database/luxe_brand.db'),
    logging: false
});

async function debugUsers() {
    try {
        const [rows] = await sequelize.query("SELECT id FROM users");
        const ids = rows.map(r => r.id);
        console.log('IDs:', ids);
        
        const counts = {};
        ids.forEach(id => {
            counts[id] = (counts[id] || 0) + 1;
        });
        
        const duplicates = Object.keys(counts).filter(id => counts[id] > 1);
        if (duplicates.length > 0) {
            console.log('DUPLICATE IDS FOUND:', duplicates.map(id => `${id} appears ${counts[id]} times`));
        } else {
            console.log('No duplicate IDs found in users table.');
        }

        const [tables] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table'");
        console.log('Current tables:', tables.map(t => t.name));

    } catch (e) {
        console.error(e);
    } finally {
        await sequelize.close();
    }
}

debugUsers();
