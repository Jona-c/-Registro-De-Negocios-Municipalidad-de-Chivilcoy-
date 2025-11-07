const Usuario = require("../models/registro");

const registrarUsuario = (req, res) => {
    const datos = req.body;

    Usuario.registrar(datos, (idSolicitador) => {
        // Insertar el estado 'pendiente' en las 3 etapas
        Usuario.inicializarTablas(idSolicitador, () => {
            res.redirect("/");
        });
    });
};

module.exports = registrarUsuario;