const { Sequelize } = require('sequelize');
const injectModels = require('../utils/injectModels');
const setUpRelations = require('../utils/setUpRelations');
require('dotenv').config();

const {
    DB_URL,
    DB_DIALECT,
    DB_PROTOCOL
} = process.env;

const database = new Sequelize(DB_URL, {
    dialect: DB_DIALECT,
    protocol: DB_PROTOCOL,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    logging: false
});

(async () => {
    try {
        await injectModels(database);
    } catch (error) {
        console.log("Error loading models", error);
    }
})();

setUpRelations(database.models);

module.exports = database;