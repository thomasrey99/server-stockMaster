const setUpRelations = (models) => {
    const { User, Product, Sale } = models;

    if (User && Sale) {
        User.hasMany(Sale, {
            foreignKey: 'userId',
            onDelete: 'CASCADE',
        });
        Sale.belongsTo(User, {
            foreignKey: 'userId',
        });
    }

    if (Product && Sale) {
        Product.hasMany(Sale, {
            foreignKey: 'productId',
            onDelete: 'CASCADE',
        });
        Sale.belongsTo(Product, {
            foreignKey: 'productId',
        });
    }
};

module.exports = setUpRelations;