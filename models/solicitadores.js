const conx = require('../database/db');

class SolicitadoresModel{

    recibe(){
        return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM solicitador`;
			conx.query(sql, [], (err, results) => {
				try {
					if (err !== null) reject(err);
					resolve(results);
				} catch (error) {
					console.log(error);
					reject(error)
				}
			});
		});
    }

	listar(id){
		return new Promise((resolve, reject) => {
			
			let sql = `SELECT completo FROM zonificacion WHERE id_solicitador = ?`;
			conx.query(sql, [id], (err, results) => {
				try {
					
					if (err !== null) reject(err);
					if(results.length > 0){
						resolve(results);
					}else{
						resolve(null);
					}
					
				} catch (error) {
					console.log(error);
					reject(error)
				}
			})
		})
	}
}

module.exports = SolicitadoresModel;