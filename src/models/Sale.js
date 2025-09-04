// models/Sale.js
const { DataTypes } = require('sequelize');

module.exports = (database) => {
    database.define(
        'Sale',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            quantity: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            totalPrice: {
                type: DataTypes.FLOAT, 
                allowNull: false,
            },
            saleDate: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW,
            }
        },
        {
            freezeTableName: true,
            timestamps: true,
            paranoid: true,
        }
    );
};
