module.exports = (sequelize, Sequelize) => {
    const Estudiante = sequelize.define("estudiante", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING,
        },
        carnet: {
            type: Sequelize.STRING,
            unique: true     // Cada carnet debe ser único
        },
        correo: {
            type: Sequelize.STRING,
        }
    }, {
        timestamps: true,    // Mantiene createdAt y updatedAt
        paranoid: true       // Habilita borrado lógico (deletedAt)
    });

    return Estudiante;
};