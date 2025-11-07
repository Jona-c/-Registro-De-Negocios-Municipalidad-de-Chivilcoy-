const conx = require('../database/db');

class UsuarioModel {

    obtenerUsuarioBase(){
        return {
            id: 0,
            nombre: '',
            apellido: '',
            email: '',
            password:'',
            dni:'',
            id_localidades: 0,
        }
    }

    async listar(callback) {
        let sql = "SELECT * FROM subadmin";
        
        conx.query(sql, [], async (err, results) => {
            callback(results);
        });
    }
    async obtenerUsuario(id, callback){
        let sql = "SELECT * FROM subadmin WHERE id = ?";
        conx.query(sql, [id], async (err, results) => {
            
            if(results.length === 0) callback (false);

            callback(results[0]);
        });
    }

    async guardar(datos, callback) {
        if (datos.id == 0){
            let sql = "INSERT INTO subadmin (dni, nombre, apellido, email, password, id_localidades)";
            sql +=  "VALUES (?, ?, ?, ?, ?, ?)";
            conx.query(sql, [datos.dni, datos.nombre, datos.apellido, datos.email, datos.password, datos.id_localidades], async (err, results) => {
                callback(results);
            });
        }else {
            let sql = "UPDATE subadmin SET dni = ?,nombre = ?, apellido = ?, email = ?, password = ?,id_localidades = ?  WHERE id = ?";
            conx.query(sql, [datos.dni,datos.nombre, datos.apellido, datos.email, datos.password,datos.id_localidades , datos.id], async (err, results) => {
                callback(results);
            });
        }
    }

    async eliminar(id, callback){
        let sql = "DELETE FROM subadmin WHERE id = ?";
        conx.query(sql, [id], async (err, results) => {
            
            callback(results);
        })
    }

};

module.exports = UsuarioModel;