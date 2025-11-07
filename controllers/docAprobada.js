const SolicitudesModel = require('../models/docAprobada');

class SolicitudesController{


    async listarSolicitudes(req, res) {
        solicitudesModel.listar((users) => {
            res.render("usuarios/docAprobada", {
                usuarios: users
            });
        });
    }

    async mostrarSolicitud(req, res) {
        const id = req.params.id;
        const idSolicitador = req.session.user.idSolicitador; // Asegúrate de obtener el id del solicitador de la sesión
    
        // Verificar el estado en la tabla 'zonificacion'
        try {
            const estado = await solicitudesModel.obtenerEstadoZonificacion(idSolicitador);
    
            if (estado === 'aprobado') {
                // Si el estado es aprobado, obtenemos la solicitud
                solicitudesModel.obtener(id, (result) => {
                    res.render("usuarios/formulario", {
                        solicitud: result
                    });
                });
            } else {
                // Si el estado no es aprobado, puedes enviar un mensaje de error o denegar el acceso
                res.redirect("/");
            }
        } catch (err) {
            console.error("Error al obtener el estado de la zonificación:", err);
            res.status(500).send('Error al verificar el estado de la solicitud.');
        }
    }
    

    async guardarSolicitudes (req, res) {
        const datos = req.body;
        datos.id_solicitador = req.session.user.idSolicitador;

        console.log('datos en controlador:' ,datos);
        console.log("Archivos en req.files:", req.files);

        if (req.files.plano_electrico) {
            datos.plano_electrico = req.files.plano_electrico[0].path;
        }
        if (req.files.plano_de_gas) {
            datos.plano_de_gas = req.files.plano_de_gas[0].path;
        }
        if (req.files.planoMunicipal) {
            datos.planoMunicipal = req.files.planoMunicipal[0].path;
        }
        if (req.files.plano_de_evacuacion) {
            datos.plano_de_evacuacion = req.files.plano_de_evacuacion[0].path;
        }
        if (req.files.carga_de_matafuego) {
            datos.carga_de_matafuego = req.files.carga_de_matafuego[0].path;
        }
        
            console.log("los datos tienen contenido");
            if(req.files.plano_electrico){
            datos.plano_electrico = req.files.plano_electrico[0].path;
            }
            if(req.files.plano_de_gas){
            datos.plano_de_gas = req.files.plano_de_gas[0].path;
            }
            if(req.files.planoMunicipal){
            datos.planoMunicipal = req.files.planoMunicipal[0].path;
            }
            if(req.files.plano_de_evacuacion){
            datos.plano_de_evacuacion = req.files.plano_de_evacuacion[0].path;
            }
            if(req.files.carga_de_matafuego){
            datos.carga_de_matafuego = req.files.carga_de_matafuego[0].path;
            }

            await solicitudesModel.completado(datos.id_solicitador);
            console.log("Datos completos:", datos);
            solicitudesModel.guardar(datos, () => {
                res.send({
                    "success": true,
                });
            });
        
        
    }

    async eliminarSolicitudes (req, res) {
        const id = req.params.id;
        solicitudesModel.eliminar(id, () => {
            res.send({
                "success": true,
            });
        });
    }
}


const solicitudesModel = new SolicitudesModel();


module.exports = SolicitudesController;