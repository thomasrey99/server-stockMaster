const { Sequelize } = require('sequelize');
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
    loggin: false
});

database.authenticate()
    .then(() => console.log('✅ DB connected to Render'))
    .catch(err => console.error("❌ DB connection error:", err));

module.exports = database;