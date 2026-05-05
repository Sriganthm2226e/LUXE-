const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database/luxe_brand.db'),
    logging: false
});

async function checkDatabase() {
    try {
        console.log('--- USER TABLE DATA ---');
        const [users] = await sequelize.query("SELECT * FROM users");
        console.log(`Total users: ${users.length}`);
        
        const idCounts = {};
        const emailCounts = {};
        
        users.forEach(u => {
            idCounts[u.id] = (idCounts[u.id] || 0) + 1;
            emailCounts[u.email] = (emailCounts[u.email] || 0) + 1;
        });
        
        console.log('Duplicates by ID:', Object.entries(idCounts).filter(([id, count]) => count > 1));
        console.log('Duplicates by Email:', Object.entries(emailCounts).filter(([email, count]) => count > 1));

        console.log('--- USER TABLE SCHEMA ---');
        const [schema] = await sequelize.query("PRAGMA table_info(users)");
        console.log(schema);

        console.log('--- INDEXES ON USERS ---');
        const [indexes] = await sequelize.query("PRAGMA index_list(users)");
        console.log(indexes);
        
        for (const idx of indexes) {
            const [idxInfo] = await sequelize.query(`PRAGMA index_info(${idx.name})`);
            console.log(`Index ${idx.name} info:`, idxInfo);
        }

        console.log('--- BACKUP TABLE ---');
        const [backupTables] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table' AND name='users_backup'");
        if (backupTables.length > 0) {
            console.log('users_backup exists.');
            const [backupData] = await sequelize.query("SELECT * FROM users_backup");
            console.log(`users_backup has ${backupData.length} rows`);
            const [backupSchema] = await sequelize.query("PRAGMA table_info(users_backup)");
            console.log('users_backup schema:', backupSchema);
        } else {
            console.log('users_backup does not exist.');
        }

    } catch (e) {
        console.error(e);
    } finally {
        await sequelize.close();
    }
}

checkDatabase();
