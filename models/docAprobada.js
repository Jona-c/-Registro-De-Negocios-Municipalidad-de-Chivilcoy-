const conx = require('../database/db');

class SolicitudesModel {

    obtenerSolicitudesBase(){
        return {
            id: 0,
            estado: '',
            plano_electrico:'',
            plano_de_gas:'',
            planoMunicipal: '',
            plano_de_evacuacion:'',
            carga_de_matafuego:'', 
            metros_a_habilitar:'',
            matafuego:'',
            matafuego_num:'',
            luz_de_emergencia:'',
            luz_de_emergencia_num:'',
            termica_y_disyuntor:'',
            termica_y_disyuntor_num:'',
            
        }
    }

    async listar(callback) {
        let sql = "SELECT * FROM solicitudes";
        
        conx.query(sql, [], async (err, results) => {
            callback(results);
        });
    }
    
    async obtenerEstadoZonificacion(idSolicitador) {
        return new Promise((resolve, reject) => {
            const sql = 'SELECT estado FROM zonificacion WHERE id_solicitador = ?';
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
        let sql = "SELECT * FROM solicitudes WHERE id = ?";
        
        conx.query(sql, [id], async (err, results) => {
            if (results.length === 0) {
                callback(this.obtenerSolicitudesBase());
            } else {
                callback(results[0]);
            }
        });
    }

    async guardar(datos, callback) {
        if (datos.id === 0 || datos.id === undefined) {
            // Inserción
            let sql = "INSERT INTO solicitudes (id_solicitador, plano_electrico ,plano_de_gas ,planoMunicipal,plano_de_evacuacion ,carga_de_matafuego ,metros_a_habilitar ,matafuego,matafuego_num ,luz_de_emergencia,luz_de_emergencia_num ,termica_y_disyuntor,termica_y_disyuntor_num)";
            sql +=  "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            conx.query(sql, [
                datos.id_solicitador, datos.plano_electrico, datos.plano_de_gas, datos.planoMunicipal, 
                datos.plano_de_evacuacion, datos.carga_de_matafuego, datos.metros_a_habilitar, datos.matafuego,
                datos.matafuego_num, datos.luz_de_emergencia, datos.luz_de_emergencia_num, 
                datos.termica_y_disyuntor, datos.termica_y_disyuntor_num
            ], async (err, results) => {
                if (err) {
                    console.error("Error en la consulta INSERT:", err);
                    return callback(err);
                }
                callback(results);
            });
        } else {
            // Actualización
            let sql = "UPDATE solicitudes SET ";
            let params = [];
    
            // Solo agregar campos definidos para el UPDATE
            if (datos.plano_electrico !== undefined && datos.plano_electrico !== "undefined") {
                sql += "plano_electrico = ?, ";
                params.push(datos.plano_electrico);
            }
            if (datos.plano_de_gas !== undefined && datos.plano_de_gas !== "undefined") {
                sql += "plano_de_gas = ?, ";
                params.push(datos.plano_de_gas);
            }
            if (datos.planoMunicipal !== undefined && datos.planoMunicipal !== "undefined") {
                sql += "planoMunicipal = ?, ";
                params.push(datos.planoMunicipal);
            }
            if (datos.plano_de_evacuacion !== undefined && datos.plano_de_evacuacion !== "undefined") {
                sql += "plano_de_evacuacion = ?, ";
                params.push(datos.plano_de_evacuacion);
            }
            if (datos.carga_de_matafuego !== undefined && datos.carga_de_matafuego !== "undefined") {
                sql += "carga_de_matafuego = ?, ";
                params.push(datos.carga_de_matafuego);
            }
            if (datos.metros_a_habilitar !== undefined && datos.metros_a_habilitar !== "undefined") {
                sql += "metros_a_habilitar = ?, ";
                params.push(datos.metros_a_habilitar);
            }
            if (datos.matafuego !== undefined && datos.matafuego !== "undefined") {
                sql += "matafuego = ?, ";
                params.push(datos.matafuego);
            }
            if (datos.matafuego_num !== undefined && datos.matafuego_num !== "undefined") {
                sql += "matafuego_num = ?, ";
                params.push(datos.matafuego_num);
            }
            if (datos.luz_de_emergencia !== undefined && datos.luz_de_emergencia !== "undefined") {
                sql += "luz_de_emergencia = ?, ";
                params.push(datos.luz_de_emergencia);
            }
            if (datos.luz_de_emergencia_num !== undefined && datos.luz_de_emergencia_num !== "undefined") {
                sql += "luz_de_emergencia_num = ?, ";
                params.push(datos.luz_de_emergencia_num);
            }
            if (datos.termica_y_disyuntor !== undefined && datos.termica_y_disyuntor !== "undefined") {
                sql += "termica_y_disyuntor = ?, ";
                params.push(datos.termica_y_disyuntor);
            }
            if (datos.termica_y_disyuntor_num !== undefined && datos.termica_y_disyuntor_num !== "undefined") {
                sql += "termica_y_disyuntor_num = ?, ";
                params.push(datos.termica_y_disyuntor_num);
            }
    
            // Quitar la última coma y agregar WHERE
            sql = sql.slice(0, -2) + " WHERE id = ? AND id_solicitador = ?";
            params.push(datos.id, datos.id_solicitador);
    
            conx.query(sql, params, async (err, results) => {
                if (err) {
                    console.error("Error en la consulta UPDATE:", err);
                    return callback(err);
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
			const sql = 'UPDATE solicitudes SET completo = 1, estado = "pendiente" WHERE id_solicitador = ?';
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
        let sql = "DELETE FROM solicitudes WHERE id = ?";
        conx.query(sql, [id], async (err, results) => {
            
            callback(results);
        })
    }
}

module.exports = SolicitudesModel;