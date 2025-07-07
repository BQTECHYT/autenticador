require('dotenv').config({ path: 'env.local' });
const Fastify = require('fastify');
const fs  = require("fs");

//Adicionemos una capa de seguridad adicional con un Middleware
const middlewares = require('./middlewares/serverMiddle');

//Importamos la ruta de los modelos de Sequelize ORM
const { sequelize } = require('./models')

//Vamos a simular un entorno de producción en el Backend con certificados
const httpsOptions = {
    key: fs.readFileSync("RUTAKEY.pem"),
    cert: fs.readFileSync("RUTACERT.pem")
}
// Git
const fastify = Fastify({
    logger: true,
    trustProxy: true,
    https: httpsOptions
});

//Registremos el middleware externo a Fastify
middlewares(fastify);

//Registramos las rutas
routes(fastify);

//Sincronizaremos la base de datos desde el Server:
sequelize.sync({
    alter:true,
    logging: console.log
}).then(() => {
    console.log('Base de datos sincronizada');
    fastify.listen({ 
        port: 8000,
        host: '0.0.0.0'
     }, (err) => {
        if (err) {
            fastify.log.error(err);
            process.exit(1);
        }
        console.log('Servidor Fastify corriendo...');
     });
}).catch((err) => {
    console.error('Error en la base de datos:', err);
    process.exit(1);
});