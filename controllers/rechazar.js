const RechazarModel = require('../models/rechazar');
const nodemailer = require('nodemailer');

const rechazarModel = new RechazarModel();

class rechazarController {
                    //TAMBIEN PODRIA APLICAR LA LOGICA ACA DE PODER APROBAR.........................................................
    async rechazar (req, res) {
        const { tabla, id } = req.body;
        req.session.usuario = { tabla, id };              //paso por parametros

        res.json({
            ok: true,
            tabla,
            id
        })
    }

    async mostrarContenido (req, res) {
        const { id } = req.session.usuario;        //recibo por parametros
        let { tabla } = req.session.usuario;
        const { texto } = req.body;
        
        await rechazarModel.desaprobar(tabla, id);
        
        const email = await rechazarModel.buscarEmail(id);

        console.log("mi email:", email.email);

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
            subject: `Correo de Rechazo de la ${tabla}`,
            html: `<div style="font-family: Arial, sans-serif; color: #333;">
                        <p>${texto.replace(/\n/g, '<br>')}</p>
                        <br>
                    </div>`
        };

        const transport = nodemailer.createTransport(config);
        await transport.sendMail(mensaje);
        
        res.json({
            ok: true,
            id
        })
    }

    async mostrarParaBorrar (req, res) {
        let tablaRecibida;
        const { tabla, id } = req.session.usuario;        //recibo por parametros

        if (tabla == 'zonificacion') {
            tablaRecibida = await rechazarModel.mostrar(tabla, id);
        } else if (tabla == 'solicitudes') {
            tablaRecibida = await rechazarModel.mostrar(tabla, id);
        } else if (tabla == 'segunrubro') {
            tablaRecibida = await rechazarModel.mostrar(tabla, id);
        } else {
            console.log("ponele que no entra en rechazar.js C");
        }

        res.render('eliminarSolicitud', {
            "user": tablaRecibida,
            tabla
		});
    }

    async eliminarContenido(req, res) {
        // Obtiene el campo a eliminar desde el cuerpo de la solicitud
        const { campo } = req.body;
    
        // Verifica si el campo y el usuario están presentes
        if (!campo || !req.session.usuario) {
            return res.json({ ok: false, message: "Faltan datos" });
        }
    
        const { tabla, id } = req.session.usuario;  // Recibe la tabla y el ID del usuario desde la sesión
    
        try {
            // Llama al modelo para eliminar el campo especificado de la tabla
            await rechazarModel.cambiar(tabla, campo, id);
            
            // Responde indicando que la operación fue exitosa
            res.json({
                ok: true,
            });
        } catch (err) {
            console.error(err);
            res.json({
                ok: false,
                message: "Error al eliminar el contenido",
            });
        }
    }
}

module.exports = rechazarController;
/*
const id = req.session.usuarioId;
        let { tabla } =req.body;
        
        const acepta = await documentosModel.aceptarDependiendoTabla(tabla, id);
        const email = await documentosModel.obtenerEmail(id);

        */