//Aqui definiremos todo lo que requiere el Auth y Fastify

const config = require("../config/serverConfig")
const { Usuario } = require("../models")

module.exports = (fastify) => {
    //Aqui registraremos CORS, JWT, Sesiones, Request's etc

    fastify.addHook("onClose", async (instance, done) => {
        console.log("Cerrando conexiones a la base de datos...")
        await fastify.db.sequelize.close()
        console.log("Conexiones Cerradas.")
        done()
    })
}