const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Usuario = sequelize.define(
        "Usuario",
        {
            idusuario: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            usuario: { type: DataTypes.STRING, allowNull: false, unique: true },
            email: { type: DataTypes.STRING, allowNull: true, unique: true },
            password: { type: DataTypes.STRING, allowNull: false },
            nombre_usuario: { type: DataTypes.STRING, allowNull: true, unique: true },
        },
        {
            tableName: "tusuarios",
            timestamps: true,
            paranoid: true,
            deletedAt: "deletedAt",
            indexes: [
                {
                    fields: ["usuario", "email"],
                    unique: true,
                },
            ],
        }
    );

    return Usuario;
};