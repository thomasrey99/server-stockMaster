// models/Product.js
const { DataTypes } = require('sequelize');

module.exports = (database) => {
    database.define(
        'Product',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            stock: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },
            priceLocal: {
                type: DataTypes.FLOAT,
                allowNull: false,
            },
            priceUSD: {
                type: DataTypes.FLOAT,
                allowNull: true,
            }
        },
        {
            freezeTableName: true,
            timestamps: true,
            paranoid: true,
        }
    );
};
