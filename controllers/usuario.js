const UsuarioModel = require('../models/usuario');
const LocalidadesModel = require('../models/localidades');

const usuarioModel = new UsuarioModel();
const localidadesModel = new LocalidadesModel();

class UsuarioController {

    async listarUsuarios(req, res) {
        usuarioModel.listar((users) => {
            res.render("usuarios/verUsuarios", {
                usuarios: users
            });
        });
    }

    async editarUsuario(req, res) {
        const id = req.params.id;
        usuarioModel.obtenerUsuario(id, (user) => {

            localidadesModel.listar((localidad) => {
                if (user === false){
                    //usuario no existe
                    user = usuarioModel.obtenerUsuarioBase();
                }
                res.render('usuarios/editarSubadmin', {
                    usuario: user,
                    localidades : localidad
                })
                
            });
        })
    }

    async guardarUsuario (req, res) {
        const datos = req.body;

        usuarioModel.guardar(datos, () => {
            res.send({
                "success": true,
            });
        });
        
    }

    async eliminarUsuario (req, res) {
        const id = req.params.id;
        usuarioModel.eliminar(id, () => {
            res.send({
                "success": true,
            });
        });
    }
}

module.exports = UsuarioController;