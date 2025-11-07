const conx = require('../database/db');

class RubrosModel{
    listarRubros() {
		return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM rubros`;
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
}

module.exports = RubrosModel;