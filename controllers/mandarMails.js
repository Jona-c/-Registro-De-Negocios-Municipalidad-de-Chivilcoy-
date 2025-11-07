const conx = require('../database/db.js');
const nodemailer = require('nodemailer');

const documentosMailController = new DocumentosMailController();

class DocumentosMailController{

    async enviarCorreo(req, res) {
        const { id, accion } = req.body;

        try {
            // Consulta para obtener los detalles del solicitante
            const [solicitante] = await conx.query(
                'SELECT solicitador.mail, solicitador.nombre FROM solicitador JOIN solicitudes ON solicitador.id = solicitudes.solicitador_id WHERE solicitudes.id = ?',
                [id]
            );

            console.log(solicitante);
            if (!solicitante || solicitante.length === 0) {
                return res.status(404).json({ mensaje: 'Solicitador no encontrado' });
            }

            const correo = solicitante[0].mail;
            const nombre = solicitante[0].nombre;

            // Crear el transportador de Nodemailer
            const transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                secure: false, 
                auth: {
                    user: 'municipalidadchivilcoyfalsa46@gmail.com',
                    pass: 'ngks dtza anaf mdpg'
                }
            });

            // Definir el asunto y el contenido del correo según la acción
            const asunto = accion === 'aceptar' ? 'Solicitud Aceptada' : 'Solicitud Rechazada';
            const mensaje = accion === 'aceptar'
                ? `Estimado/a ${nombre},\n\nSu solicitud ha sido aceptada.\n\nSaludos, Municipalidad de Chivilcoy.`
                : `Estimado/a ${nombre},\n\nLamentamos informarle que su solicitud ha sido rechazada.\n\nSaludos, Municipalidad de Chivilcoy.`;

            // Configuración del correo
            const mailOptions = {
                from: 'municipalidadchivilcoyfalsa46@gmail.com',
                to: correo, 
                subject: asunto,
                text: mensaje
            };

            // Enviar el correo
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error('Error al enviar el correo:', error);
                    return res.status(500).json({ mensaje: 'Error al enviar el correo', error });
                }
                console.log('Correo enviado: ' + info.response);
                res.json({ mensaje: 'Correo enviado exitosamente' });
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error interno del servidor' });
        }
    }
}



module.exports = DocumentosMailController;