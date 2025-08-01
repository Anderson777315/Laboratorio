// Archivo: app/models/Libro.js
module.exports = (sequelize, Sequelize) => {
    const Libro = sequelize.define("libro", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        titulo: {
            type: Sequelize.STRING,
        },
        autor: {
            type: Sequelize.STRING,
        },
        anioPublicacion: {
            type: Sequelize.INTEGER,
        },
        genero: {
            type: Sequelize.STRING,
        },
        disponible: {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: true
        }
    }, {
        timestamps: true, // Crea campos createdAt y updatedAt automáticamente
        paranoid: true   // Habilita borrado lógico (crea campo deletedAt)
    });

    return Libro;
};