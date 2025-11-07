const db = require('../database/db');

// Función para verificar usuario en las tres tablas
const verificarUsuario = (email, password, callback) => {
    const tablas = ['admin', 'subadmin', 'solicitador'];
    let usuarioEncontrado = false;

    // Iterar sobre las tablas para buscar el usuario
    tablas.forEach((tabla, index) => {
        const query = "SELECT * FROM ?? WHERE email = ? AND password = ?";
        db.query(query, [tabla, email, password], (err, result) => {
            if (err) {
                return callback(err, null);
            }
            if (result.length > 0 && !usuarioEncontrado) {
                usuarioEncontrado = true;
                callback(null, { user: result[0], role: tabla });
            }
            // Si se han verificado todas las tablas y no se encuentra usuario
            if (index === tablas.length - 1 && !usuarioEncontrado) {        //poner que si se encontro pero esta mal la contra
                callback(null, null);
            }
        });
    });
};

module.exports = {
    verificarUsuario
};