const { Sequelize } = require('sequelize');

const database = 'bqtechdb';
const username = 'bqtech';
const password = 'bqtech';
const host = 'localhost';
const dialect = 'postgres';
const logging = console.log;

//Instanciemos Sequelize:
const sequelize = new Sequelize(database, username, password, {
    host, dialect, logging,
});

//Probamos la conexión:
(async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión establecida correctamente.');
    } catch (error) {
        console.error('NO se pudo coenctar a la vase de datos:', error);
    }
})();

module.exports = { sequelize, database, username, password, host, dialect, logging };