const conx = require('../database/db');

class rechazarModel {
    desaprobar(tabla, id) {
        return new Promise((resolve) => {            
            let sql;
            if (tabla == 'zonificacion') {
                sql = `UPDATE ?? SET completo = 0, paso = 0, estado = "desaprobado" WHERE id_solicitador = ?`;
            } else {
                sql = `UPDATE ?? SET completo = 0, estado = "desaprobado" WHERE id_solicitador = ?`;
            }

            conx.query(sql, [tabla, id], (err, results) => {
                if(err) {
                    resolve(null);
                } else {
                    resolve(results[0]);
                }
            })
        });
    }

    buscarEmail(id) {
        return new Promise((resolve) => {
            let sql = `SELECT email FROM solicitador WHERE id = ?`;

            conx.query(sql, [id], (err, results) => {
                if(err) {
                    resolve(null);
                } else {
                    resolve(results[0]);
                }
            })
        })
    }

    mostrar(tabla, id) {
        return new Promise((resolve) => {
            let sql = `SELECT * FROM ?? WHERE id_solicitador = ?`;

            conx.query(sql, [tabla, id], (err, results) => {
                if(err) {
                    resolve(null);
                } else {
                    resolve(results[0]);
                }
            })
        });
    }

    cambiar(tabla, campo, id) {
        return new Promise((resolve, reject) => {
            // La consulta SQL para actualizar el campo con un valor null
            const sql = `UPDATE ?? SET ?? = null WHERE id_solicitador = ?`;  // Uso de ?? para prevenir inyecciones SQL
    
            conx.query(sql, [tabla, campo, id], (err, results) => {
                if (err) {
                    reject(err);  // Si ocurre un error, lo rechazamos
                } else {
                    resolve(results);  // Si la consulta es exitosa, resolvemos la promesa
                }
            });
        });
    }
}

module.exports = rechazarModel;