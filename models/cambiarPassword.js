const conx = require('../database/db');

class passwordModel {
    buscarEmail(recibeEmail) {
        return new Promise((resolve) => {
            let sql = 'SELECT email FROM solicitador where email = ?';

            conx.query(sql, [recibeEmail], (err, results) => {
                if(err) {
                    resolve(null);
                } else {
                    resolve(results[0]);
                }
            });
        });
    };

    async modificarPassword (email, password, callback) {
        const sql = 'UPDATE solicitador SET password = ? where email = ?';
        conx.query(sql, [password, email], async (err, results) => {
            if(err) {
                callback(null);
            } else {
                callback(results);
            }
        });
    }
}

module.exports = passwordModel;