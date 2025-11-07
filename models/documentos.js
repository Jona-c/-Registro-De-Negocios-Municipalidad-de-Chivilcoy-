const conx = require('../database/db');

const obtenerZonificacionBase = {
    id: 0,
    id_solicitador: 0,
	estado: '',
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
    constanciaAFIP: ''
}

const obtenerSolicitudesBase = {
    id: 0,
    id_solicitador: 0,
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
    termica_y_disyuntor_num:''
}

const obtenerSegunRubroBase = {
    id: 0,
    id_solicitador: 0,
	estado: '',
    poliza: '',
    asistenciaMedica: '',
    documentacionTecnica: '',
}

class DocumentosModel {

    obtenerZonificacion(id){
        return new Promise((resolve, reject) => {
			let sql = `SELECT Z.*, R.nombre_rubro FROM zonificacion Z inner join rubros R on (R.id = Z.id_rubro) WHERE Z.id_solicitador = ?`;
			conx.query(sql, [id], (err, results) => {
				try {
					if (err !== null) reject(err);

					if (results.length == 0) resolve(obtenerZonificacionBase);

					resolve(results[0]);
				} catch (error) {
					reject(error)
				}

			});
		});
    }

    obtenerSolicitudes(id) {
        return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM solicitudes WHERE id_solicitador = ?`;
			conx.query(sql, [id], (err, results) => {
				try {
					if (err !== null) reject(err);

					if (results.length == 0) resolve(obtenerSolicitudesBase);

					resolve(results[0]);
				} catch (error) {
					reject(error)
				}

			});
		});
    }

    obtenerSegunRubro(id) {
		return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM segunrubro WHERE id_solicitador = ?`;
			conx.query(sql, [id], (err, results) => {
				try {
					if (err !== null) reject(err);

					if (results.length == 0) resolve(obtenerSegunRubroBase);

					resolve(results[0]);
				} catch (error) {
					reject(error)
				}

			});
		});
	}

    
    async eliminarZonificacion(id, callback) {
        let sql = "DELETE FROM zonificacion WHERE id = ?";
        
        conx.query(sql, [id], async (err, results) => {
            if (err) throw err;
            callback(results);
        });
    }

    async eliminarSolicitudes(id, callback) {
        let sql = "DELETE FROM solicitudes WHERE id = ?";
        
        conx.query(sql, [id], async (err, results) => {
            if (err) throw err;
            callback(results);
        });
    }

    async eliminarSegunRubro(id, callback) {
        let sql = "DELETE FROM segunrubro WHERE id = ?";
        
        conx.query(sql, [id], async (err, results) => {
            if (err) throw err;
            callback(results);
        });
    }

	obtenerEmail(id) {
		return new Promise((resolve) => {
			let sql = 'SELECT email FROM solicitador WHERE id = ?';

			conx.query(sql, [id], (err, results) => {
				if(err) {
					resolve(null);
				} else {
					resolve(results[0]);
				}
			})
		});
	}

	aceptarDependiendoTabla(tabla, id) {
		return new Promise((resolve) => {
			let sql = 'UPDATE ?? SET estado = "aprobado" WHERE id_solicitador = ?';

			conx.query(sql, [tabla, id], (err, results) => {
				if(err) {
					resolve(null);
				} else {
					resolve(results[0]);
				}
			})
		});
	}
}

module.exports = DocumentosModel;