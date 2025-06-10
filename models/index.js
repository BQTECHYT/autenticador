const sequelizeConfig = require("../config/databaseLocal");
const { Sequelize } = require("sequelize");

//Empezamos a inicializar el objeto Sequelize:

const sequelize = new Sequelize(
    sequelizeConfig.database,
    sequelizeConfig.username,
    sequelizeConfig.password,
    {
        host: sequelizeConfig.host,
        dialect: "postgres",
        port: 5432,
        logging: true,
    }
);

const models = {
    Usuario: require("./mUsuario")(sequelize),
};

const { Usuario } = models;

//Aqui definimos las relaciones (ER)

module.exports = { sequelize, Sequelize, ...models };
