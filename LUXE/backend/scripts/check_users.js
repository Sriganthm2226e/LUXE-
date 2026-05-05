const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database/luxe_brand.db'),
    logging: false
});

async function checkUsers() {
    try {
        const [tables] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table';");
        console.log('Tables:', tables.map(t => t.name));

        const hasUsersBackup = tables.some(t => t.name === 'users_backup');
        console.log('Has users_backup:', hasUsersBackup);

        if (hasUsersBackup) {
            const [backupCount] = await sequelize.query("SELECT COUNT(*) as count FROM users_backup");
            console.log('users_backup row count:', backupCount[0].count);
        }

        const [duplicates] = await sequelize.query("SELECT id, COUNT(*) as count FROM users GROUP BY id HAVING count > 1");
        console.log('Duplicate IDs in users:', duplicates);

        const [userCount] = await sequelize.query("SELECT COUNT(*) as count FROM users");
        console.log('Total users:', userCount[0].count);

    } catch (e) {
        console.error(e);
    } finally {
        await sequelize.close();
    }
}

checkUsers();
