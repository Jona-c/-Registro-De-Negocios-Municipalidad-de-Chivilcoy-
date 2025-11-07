const express = require('express');
const router = express.Router();

const authController = require('../controllers/login');
const autenticarMiddleware = require('../middleware/verificacion');

const SolicitadoresController = require('../controllers/solicitadores');
const solicitadoresController = new SolicitadoresController();

const zonificacionController = require('../controllers/zonificacion');
const controllerZonificacion = new zonificacionController();

// Ruta para iniciar sesión
router.get('/', (req, res) => res.render('iniciarSesion'));
router.post('/iniciarSesion', authController.login);

// Rutas protegidas
router.get('/admin', autenticarMiddleware(['admin']), (req, res) => res.render('admin'));
router.get('/enviarSolicitud', autenticarMiddleware(['solicitador']), controllerZonificacion.mostrarEnviarSolicitud);
router.get('/solicitudes', autenticarMiddleware(['admin', 'subadmin']), solicitadoresController.listarSolicitudes);

// Ruta para cerrar sesión
router.get('/logout', authController.logout);

module.exports = router;