const DocumentosModel = require('../models/documentos');
const nodemailer = require('nodemailer');

const documentosModel = new DocumentosModel();

class DocumentosController {

    async mostrarDocumentos(req, res) {
        const id = req.params.id;
        req.session.usuarioId = id;

        const zonific = await documentosModel.obtenerZonificacion(req.params.id);
        const docAprob = await documentosModel.obtenerSolicitudes(req.params.id);
        const segunRubr = await documentosModel.obtenerSegunRubro(req.params.id);
        
        
        res.render('documentos', {
            "userz": zonific,
            "userd": docAprob,
			"usersr": segunRubr
		});
    }

    async eliminarDocumentoZ(req, res) {
        const id = req.params.id;

        documentosModel.eliminarZonificacion(id, () => {
            res.send({
                "success": true,
            });
        });
    }

    async eliminarDocumentoSolic(req, res) {
        const id = req.params.id;

        documentosModel.eliminarSolicitudes(id, () => {
            res.send({
                "success": true,
            });
        });
    }

    async eliminarDocumentoSR(req, res) {
        const id = req.params.id;

        documentosModel.eliminarSegunRubro(id, () => {
            res.send({
                "success": true,
            });
        });
    }

    async aceptar(req, res) {
        const id = req.session.usuarioId;
        let { tabla } =req.body;
        
        const acepta = await documentosModel.aceptarDependiendoTabla(tabla, id);
        const email = await documentosModel.obtenerEmail(id);

        if (tabla == 'zonificacion') {
            tabla = "Primer Etapa";
        } else if (tabla == 'solicitudes') {
            tabla = "Segunda Etapa";
        } else if (tabla == 'segunrubro') {
            tabla = "Tercer Etapa";
        }

        const config  = {
            host: 'smtp.gmail.com',
            port: 587,
            auth: {
                user: 'municipalidadchivilcoyfalsa46@gmail.com',
                pass: 'ngks dtza anaf mdpg'
            }
        }

        const mensaje = {
            from: 'municipalidadchivilcoyfalsa46@gmail.com',
            to: `${email.email}`,
            subject: `Correo de Aceptación de ${tabla}`,
            text: `Fue Aceptada la ${tabla} de su Habilitación. Por favor continue con la documentación. Saludos.`
        }

        const transport = nodemailer.createTransport(config);
        await transport.sendMail(mensaje);
    }

}

module.exports = DocumentosController;
