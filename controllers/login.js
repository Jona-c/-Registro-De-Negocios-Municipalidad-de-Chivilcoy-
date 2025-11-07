const usuarioModel = require('../models/login');

const login = (req, res) => {
    const { email, password } = req.body;

    // Verificar usuario en las tablas
    usuarioModel.verificarUsuario(email, password, (err, result) => {
        if (err) return res.render('error', { message: 'Error en la base de datos' });

        if (result) {
            // Almacenar el rol del usuario en la sesión
            req.session.user = { role: result.role, idSolicitador: result.user.id, hola: 'hola' };

            // Redirigir según el rol del usuario
            switch (result.role) {
                case 'admin':
                    return res.redirect('/admin');
                case 'subadmin':
                    return res.redirect('/solicitudes');
                case 'solicitador':
                    return res.redirect('/enviarSolicitud');
            }
        } else {
            // Si no se encuentra el usuario
            return res.render('iniciarSesion', { error: 'Campos Incorrectos' });
        }
    });
};

const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.render('error', { message: 'Error al cerrar sesión' });
        }
        res.redirect('/');  // Redirige a la página de inicio de sesión
    });
};

module.exports = {
    login,
    logout
};
