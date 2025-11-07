const conx = require("../database/db");

const Usuario = {
    registrar(datos, callback) {
        let sql = "INSERT INTO solicitador (nombre, apellido, email, password) VALUES (?, ?, ?, ?)";
        
        conx.query(sql, [datos.nom, datos.ape, datos.mail, datos.pass], (error, results) => {
            
            //Obtiene el id del solicitador
            const idSolicitador = results.insertId;
            callback(idSolicitador);
        });
    },

    inicializarTablas(idSolicitador, callback) {
        let sqlZonificacion = "INSERT INTO zonificacion (id_solicitador, id_rubro, estado) VALUES (?, 1, 'pendiente')";
        let sqlSolicitudes = "INSERT INTO solicitudes (id_solicitador, estado) VALUES (?, 'pendiente')";
        let sqlSegunRubro = "INSERT INTO segunrubro (id_solicitador, estado) VALUES (?, 'pendiente')";

        conx.query(sqlZonificacion, [idSolicitador], () => {
            conx.query(sqlSolicitudes, [idSolicitador], () => {
                conx.query(sqlSegunRubro, [idSolicitador], () => {
                    callback(null);
                });
            });
        });
    }
};

module.exports = Usuario;