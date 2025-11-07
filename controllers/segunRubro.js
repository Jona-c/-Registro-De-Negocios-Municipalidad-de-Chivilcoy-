const SolicitudesModel = require('../models/segunRubro');

const solicitudesModel = new SolicitudesModel();

class SolicitudesController {

    async listarSolicitudes(req, res) {
        solicitudesModel.listar((users) => {
            res.render("lisSegunRubro", {
                usuarios: users
            });
        });
    }

    async mostrarSolicitud(req, res) {
        const id = req.params.id;
        const idSolicitador = req.session.user.idSolicitador; // Asegúrate de obtener el id del solicitador de la sesión
    
        // Verificar el estado en la tabla 'solicitudes'
        try {
            const estado = await solicitudesModel.obtenerEstadoSolicitud(idSolicitador);
    
            if (estado === 'aprobado') {
                // Si el estado es aprobado, obtenemos la solicitud
                solicitudesModel.obtener(id, (result) => {
                    res.render("docSegunRubro", {
                        solicitud: result
                    });
                });
            } else {
                // Si el estado no es aprobado, puedes enviar un mensaje de error o denegar el acceso
                res.redirect("/");
            }
        } catch (err) {
            console.error("Error al obtener el estado de la solicitud:", err);
            res.status(500).send('Error al verificar el estado de la solicitud.');
        }
    }
    

    async guardarSolicitudes (req, res) {
        const datos = req.body;

        datos.id_solicitador = req.session.user.idSolicitador;
        if(req.files.poliza || req.files.asistenciaMedica || req.files.documentacionTecnica){
            if (req.files.poliza) {
                datos.poliza = req.files.poliza[0].path; 
            }
            if (req.files.asistenciaMedica) {
                datos.asistenciaMedica = req.files.asistenciaMedica[0].path;  
            }
            if (req.files.documentacionTecnica) {
                datos.documentacionTecnica = req.files.documentacionTecnica[0].path;
            }

            await solicitudesModel.completado(datos.id_solicitador);
            solicitudesModel.guardar(datos, () => {
                res.send({
                    "success": true,
                });
                
            });
        } else {
        await solicitudesModel.completado(datos.id_solicitador);
                res.send({
                    "success": true,
                });
            }

        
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

module.exports = SolicitudesController;