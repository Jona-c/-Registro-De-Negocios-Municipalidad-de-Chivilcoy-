const conx = require('../database/db');

const FormularioBase = {
	id: 0,
	paso: 0,
	habilitacion_renovacion: '',
	nombre_apellido_locador: '',
	dni_locador: '',
	domicilio_locador: '',
	telefono_locador: 0,
	nombre_apellido_locatario: '',
	dni_locatario: '',
	cuit_locatario: '',
	domicilio_locatario: '',
	telefono_locatario: 0,
	direccion_inmueble: '',
	datos_catastrales: '',
	circ: '',
	sec: '',
	mzna: '',
	parcela: '',
	id_rubro: 0,
	descripcion: '',
	copiaDNI: '',
	comprobantePropiedad: '',
	copiaEstatuto: '',
	constanciaAFIP: '',
}

class ZonificacionModel{


	guardarFormulario(datos) {
		const {
			habilitacion_renovacion, nombre_apellido_locador, dni_locador, domicilio_locador, telefono_locador,
			nombre_apellido_locatario, dni_locatario, cuit_locatario, domicilio_locatario, telefono_locatario,
			direccion_inmueble, datos_catastrales, circ, sec, mzna, parcela, id_rubro, descripcion,copiaDNI,
			comprobantePropiedad,copiaEstatuto,constanciaAFIP
		} = datos;

		

		let sql = `INSERT INTO zonificacion (habilitacion_renovacion, nombre_apellido_locador, dni_locador,
			domicilio_locador, telefono_locador, nombre_apellido_locatario, dni_locatario, 
			cuit_locatario, domicilio_locatario, telefono_locatario, direccion_inmueble, datos_catastrales, 
			circ, sec, mzna, parcela, id_rubro, descripcion,copiaDNI,
			comprobantePropiedad,copiaEstatuto,constanciaAFIP) VALUES (?,?,?,?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
		return new Promise((resolve, reject) => {
			conx.query(sql, [habilitacion_renovacion, nombre_apellido_locador, dni_locador,
				domicilio_locador, telefono_locador, nombre_apellido_locatario, dni_locatario, 
				cuit_locatario, domicilio_locatario, telefono_locatario, direccion_inmueble, datos_catastrales, 
				circ, sec, mzna, parcela, id_rubro, descripcion,copiaDNI,
				comprobantePropiedad,copiaEstatuto,constanciaAFIP], async (err, res) => {
				if (err) {
					return reject(err)
				}
				resolve(res)
				
			})

		})


	}

	guardarPasoUno(datos) {
		const {
			id_zonificacion, id_solicitador, habilitacion_renovacion, nombre_apellido_locador, dni_locador, domicilio_locador, telefono_locador,
			nombre_apellido_locatario, dni_locatario, cuit_locatario, domicilio_locatario, telefono_locatario
		} = datos;

		console.log("llega modelo");

		if (id_zonificacion === undefined || id_zonificacion === null || id_zonificacion === 0) {
			let sql = `INSERT INTO zonificacion (paso, id_solicitador, habilitacion_renovacion, nombre_apellido_locador, dni_locador,
				domicilio_locador, telefono_locador, nombre_apellido_locatario, dni_locatario, 
				cuit_locatario, domicilio_locatario, telefono_locatario, id_rubro) VALUES (?,?,?,?,?,?, ?, ?, ?, ?, ?, ?, ?)`;
			return new Promise((resolve, reject) => {
				conx.query(sql, [1, id_solicitador, habilitacion_renovacion, nombre_apellido_locador, dni_locador,
					domicilio_locador, telefono_locador, nombre_apellido_locatario, dni_locatario, 
					cuit_locatario, domicilio_locatario, telefono_locatario, 1], async (err, res) => {
					if (err) {
						return reject(err)
					}
					resolve(res)
				})
			})
		} else {
			let sql = "UPDATE zonificacion ";
			sql += "SET paso = ?, habilitacion_renovacion = ?, nombre_apellido_locador = ?, ";
			sql += "dni_locador = ?, domicilio_locador = ?, telefono_locador = ?, ";
			sql += "nombre_apellido_locatario = ?, dni_locatario = ?, cuit_locatario = ?, ";
			sql += "domicilio_locatario = ?, telefono_locatario = ? ";
			sql += "WHERE id = ? ";

			return new Promise((resolve, reject) => {
				conx.query(sql, [1, habilitacion_renovacion, nombre_apellido_locador, dni_locador,
					domicilio_locador, telefono_locador, nombre_apellido_locatario, dni_locatario, 
					cuit_locatario, domicilio_locatario, telefono_locatario, id_zonificacion], async (err, res) => {
					if (err) {
						return reject(err)
					}
					resolve(true)
				})
			});
		}
	}

	completado(id) {
		return new Promise((resolve, reject) => {
			const sql = 'UPDATE zonificacion SET completo = 1, estado = "pendiente" WHERE id_solicitador = ?';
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

	guardarPasoDos(datos) {
		const {
			id_zonificacion, id_solicitador, direccion_inmueble, datos_catastrales, circ, sec, mzna, parcela, 
			descripcion, id_rubro
		} = datos;

		console.log("llega modelo");

		if (id_zonificacion === undefined || id_zonificacion === null || id_zonificacion === 0) {
			let sql = `INSERT INTO zonificacion (paso, id_solicitador, direccion_inmueble, datos_catastrales, circ, sec, mzna, parcela,
			descripcion, id_rubro) VALUES (?,?,?,?,?,?, ?, ?, ?, ?)`;
			return new Promise((resolve, reject) => {
				conx.query(sql, [2, id_solicitador,  direccion_inmueble, datos_catastrales, circ, sec, mzna, parcela,
					descripcion, id_rubro], async (err, res) => {
					if (err) {
						return reject(err)
					}
					resolve(res)
				})
			})
		} else {
			let sql = "UPDATE zonificacion ";
			sql += "SET paso = ?, direccion_inmueble = ?, ";
			sql += "datos_catastrales = ?, circ = ?, sec = ?, ";
			sql += "mzna = ?, parcela = ?, descripcion = ?,id_rubro = ? ";
			sql += "WHERE id = ? ";

			return new Promise((resolve, reject) => {
				conx.query(sql, [2,  direccion_inmueble, datos_catastrales, circ, sec, mzna, parcela,
					descripcion, id_rubro, id_zonificacion], async (err, res) => {
					if (err) {
						return reject(err)
					}
					resolve(true)
				})
			});
		}
	}

	guardarPasoTres(datos) {
		const { datosFormulario, copiaDNI, comprobantePropiedad, copiaEstatuto, constanciaAFIP } = datos;
	
		let sql = "UPDATE zonificacion SET paso = ?";
		let params = [3];
	
		if (copiaDNI !== null) {
			sql += ", copiaDNI = ?";
			params.push(copiaDNI);
		}
		if (comprobantePropiedad !== null) {
			sql += ", comprobantePropiedad = ?";
			params.push(comprobantePropiedad);
		}
		if (copiaEstatuto !== null) {
			sql += ", copiaEstatuto = ?";
			params.push(copiaEstatuto);
		}
		if (constanciaAFIP !== null) {
			sql += ", constanciaAFIP = ?";
			params.push(constanciaAFIP);
		}
	
		sql += " WHERE id = ?";
		params.push(datosFormulario.id_zonificacion);
	
		return new Promise((resolve, reject) => {
			conx.query(sql, params, (err, res) => {
				if (err) {
					return reject(err);
				}
				resolve(res);
			});
		});
	}


	listarFormulario(id) {
		return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM zonificacion WHERE id = ?`;
			conx.query(sql, [id], (err, results) => {
				try {
					if (err !== null) reject(err);
					if (results.length == 0) resolve(FormularioBase);
					resolve(results[0]);
				} catch (error) {
					console.log(error);
					reject(error)
				}

			});
		});
	}

	listarFormulario2(id) {
		return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM zonificacion WHERE id = ?`;
			conx.query(sql, [id], (err, results) => {
				try {
					if (err !== null) reject(err);

					if (results.length == 0) resolve(FormularioBase);

					resolve(results[0]);
				} catch (error) {
					reject(error)
				}

			});
		});
	}

	buscarSolicitudPorSolicitadorZ(id_solicitador) {
		return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM zonificacion WHERE id_solicitador = ? LIMIT 0,1`;
			conx.query(sql, [id_solicitador], (err, results) => {
				try {
					if (err !== null) reject(err);
					if (results.length == 0) resolve(FormularioBase);
					resolve(results[0]);
				} catch (error) {
					console.log(error);
					reject(error)
				}

			});
		});
	}

    buscarEstado(tabla, id_solicitador) {
        return new Promise((resolve) => {
            let sql = `SELECT * FROM ${tabla} WHERE id_solicitador = ? LIMIT 0,1`;
            conx.query(sql, [id_solicitador], (err, results) => {
                resolve(results[0]);
            });
        });
    }

	buscarNombreApellido(id_solicitador) {
		return new Promise((resolve) => {
			let sql = `SELECT nombre, apellido FROM solicitador WHERE id = ? LIMIT 0,1`;
			
			conx.query(sql, [id_solicitador] ,(err, results) => {
				resolve(results[0]);
			});
		});
	}
}

module.exports = ZonificacionModel; 