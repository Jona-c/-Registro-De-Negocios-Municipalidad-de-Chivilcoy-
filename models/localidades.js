const conx = require('../database/db');

class LocalidadesModel {

    async listar(callback) {
        let sql = "SELECT * FROM localidades";
        
        conx.query(sql, [], async (err, results) => {
            callback(results);
        });
    }
};

module.exports = LocalidadesModel;
