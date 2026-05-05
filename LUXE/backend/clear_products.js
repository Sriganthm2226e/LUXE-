const { Product, sequelize } = require('./app/models');

async function clearProducts() {
    try {
        await sequelize.authenticate();
        await Product.destroy({ truncate: true, cascade: true });
        console.log('All products have been deleted successfully.');
    } catch (error) {
        console.error('Error clearing products:', error);
    } finally {
        process.exit();
    }
}
clearProducts();
