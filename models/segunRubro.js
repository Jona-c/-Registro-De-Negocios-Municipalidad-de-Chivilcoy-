const conx = require('../database/db');

class SolicitudesModel {

    obtenerSolicitudesBase(){
        return {
            id: 0,
            poliza: '',
            asistenciaMedica: '',
            documentacionTecnica: '',
        }
    }

    async listar(callback) {
        let sql = "SELECT * FROM segunrubro";
        
        conx.query(sql, [], async (err, results) => {
            callback(results);
        });
    }
    
    async obtenerEstadoSolicitud(idSolicitador) {
        return new Promise((resolve, reject) => {
            const sql = 'SELECT estado FROM solicitudes WHERE id_solicitador = ?';
            conx.query(sql, [idSolicitador], (err, results) => {
                if (err) {
                    return reject(err); // Si hay error, rechazamos la promesa
                }
                if (results.length > 0) {
                    resolve(results[0].estado); // Si existe el resultado, devolvemos el estado
                } else {
                    resolve(null); // Si no se encuentra el estado, retornamos null
                }
            });
        });
    }

    // Función para obtener la solicitud
    async obtener(id, callback) {
        let sql = "SELECT * FROM segunrubro WHERE id = ?";
        
        conx.query(sql, [id], async (err, results) => {
            if (results.length === 0) {
                callback(this.obtenerSolicitudesBase());
            } else {
                callback(results[0]);
            }
        });
    }


    async guardar(datos, callback) {
        if (datos.id == 0 || datos.id == undefined){
            console.log('datos en modelo', datos);
            console.log('estos son datos en modelo   poliza:', datos.poliza)
            
            
            let sql = "INSERT INTO segunrubro (id_solicitador, poliza, asistenciaMedica, documentacionTecnica)";
            sql +=  "VALUES (?, ?, ?, ?)";
            conx.query(sql, [datos.id_solicitador, datos.poliza, datos.asistenciaMedica, datos.documentacionTecnica], async (err, results) => {
                if (err) {
                    console.error("Error al insertar datos:", err);
                    return callback(null, err);
                }

                callback(results);
            });
        }else {
            let sql = "UPDATE segunrubro SET ";
            let params = [];
        
            // Verificar si el valor es realmente `undefined` o la cadena "undefined"
            if (datos.poliza !== undefined && datos.poliza !== "undefined") {
                sql += "poliza = ?, ";
                params.push(datos.poliza);
            }
            if (datos.asistenciaMedica !== undefined && datos.asistenciaMedica !== "undefined") {
                sql += "asistenciaMedica = ?, ";
                params.push(datos.asistenciaMedica);
            }
            if (datos.documentacionTecnica !== undefined && datos.documentacionTecnica !== "undefined") {
                sql += "documentacionTecnica = ?, ";
                params.push(datos.documentacionTecnica);
            }
        
            // Quitar la coma final y añadir la condición WHERE
            sql = sql.slice(0, -2) + " WHERE id_solicitador = ?";
            params.push(datos.id_solicitador);
        
            console.log("parametros", params);
        
            conx.query(sql, params, async (err, results) => {
                if (err) {
                    console.error("Error al actualizar datos:", err);
                    return callback(null, err);
                }
        
                if (results.affectedRows === 0) {
                    console.warn("No se actualizó ninguna fila. Verifica el ID.");
                }
        
                callback(results);
            });
        }
    }

    async completado(id) {
		return new Promise((resolve, reject) => {
			const sql = 'UPDATE segunrubro SET completo = 1, estado = "pendiente" WHERE id_solicitador = ?';
			conx.query(sql, [id], (err, results) => {
				try {
					if (err !== null) reject(err);
					resolve(results);
				} catch (error) {
					console.log(error);
					reject(error)
				}
			})
		});
	}

    async eliminar(id, callback){
        let sql = "DELETE FROM segunrubro WHERE id = ?";
        conx.query(sql, [id], async (err, results) => {
            
            callback(results);
        })
    }
}

module.exports = SolicitudesModel;