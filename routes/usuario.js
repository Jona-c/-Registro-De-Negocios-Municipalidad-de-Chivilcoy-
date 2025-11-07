const express = require('express');
const router = express.Router();

const autenticarMiddleware = require('../middleware/verificacion');

const UsuarioController = require('../controllers/usuario');
const usuarioController = new UsuarioController();

router.get('/usuarios', autenticarMiddleware(['admin']), usuarioController.listarUsuarios);
router.get('/usuario/:id', autenticarMiddleware(['admin']), usuarioController.editarUsuario);

router.post('/usuario', autenticarMiddleware(['admin']), usuarioController.guardarUsuario);

router.delete('/usuario/:id/eliminar', autenticarMiddleware(['admin']), usuarioController.eliminarUsuario);

module.exports = router;