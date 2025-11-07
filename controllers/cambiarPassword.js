const PassModel = require('../models/cambiarPassword');
const nodemailer = require('nodemailer');

const passModel = new PassModel();

class passwordController {
    async mandaMsj(req, res) {
        const {email} = req.body;

        const emailSol = await passModel.buscarEmail(email);

        if ( emailSol != undefined || emailSol != null ) {
            let numeroAleatorio = Math.round(Math.random() * (999999 - 100000) + 1);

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
                to: `${email}`,
                subject: 'Correo de Recuperación de Cuenta',
                text: `Introduzca este código para poder Cambiar su Contraseña: ${numeroAleatorio}`
            }

            const transport = nodemailer.createTransport(config);
            await transport.sendMail(mensaje);

            console.log(numeroAleatorio);

            req.session.codigo = numeroAleatorio;
            req.session.email = email;
            res.json({
                ok: true
            })
        } else {
            res.json({
                message: "Ese Correo no fue encontrado. Intente nuevamente",
                ok: false
            })
        }
    }

    async comparaCod(req, res) {
        const codigoRecibido = req.session.codigo;

        const { codigo } = req.body;

        if ( codigo == codigoRecibido ) {
            res.json({
                ok: true
            })
        } else if ( codigo == undefined || codigo == null ) {
            res.json({
                message: "Introduzca el código",
                ok: false
            })
        } else {
            res.json({
                message: "Código invalido. Intente nuevamente",
                ok: false
            })
        }
    }

    async verifica (req, res) {
        const email = req.session.email;

        const { password1, password2 } = req.body;
        if (password1 == '' && password2 == '') {
            return res.json ({
                message: "Los campos no pueden estar vacios",
                ok: false
            })
        }
        if ( password1 === password2 ) {
            await passModel.modificarPassword( email, password2, (data) => {
                if(data == null) {
                    return res.json ({  //res.status(500).json 
                        message: "Error del servidor",
                        ok: false
                    })
                }
                res.json({
                    message: "contraseñas correctas",
                    ok: true
                })
            });
        } else {
            res.json({
                message: "Las Contraseñas no coinciden. Intente nuevamente",
                ok: false
            })
        }
    }
}

module.exports = passwordController;