const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database/luxe_brand.db'),
    logging: false
});

async function checkTables() {
    try {
        const [results] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table';");
        console.log('Tables:', results.map(r => r.name));
        
        for (const table of results) {
            const [count] = await sequelize.query(`SELECT COUNT(*) as count FROM ${table.name}`);
            console.log(`Table ${table.name} has ${count[0].count} rows`);
        }
    } catch (e) {
        console.error(e);
    } finally {
        await sequelize.close();
    }
}

checkTables();
