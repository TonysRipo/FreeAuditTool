import { Sequelize } from 'sequelize';

const database = new Sequelize('database_name', 'username', 'password', {
    host: 'localhost',
    dialect: 'postgres', // or 'mysql', 'sqlite', etc.
    logging: false, // Set to true for SQL query logging
});

export default database;