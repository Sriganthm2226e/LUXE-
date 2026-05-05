/**
 * Initialize the LUXE database
 * Creates all tables if they don't exist
 */
const { sequelize } = require('../app/models');

const initDatabase = async () => {
    try {
        console.log('========================================');
        console.log('LUXE Database Initialization');
        console.log('========================================');
        console.log('Creating database tables...\n');

        // Sync all models (create tables)
        await sequelize.sync({ force: false, alter: false });

        console.log('✅ Database tables created successfully!');
        console.log('========================================');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error initializing database:', error);
        process.exit(1);
    }
};

initDatabase();
