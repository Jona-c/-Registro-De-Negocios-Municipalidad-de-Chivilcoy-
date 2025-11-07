const express = require('express');
const router = express.Router();
const documentosMailController = require('../controllers/documentosMailController');
const autenticarMiddleware = require('../middleware/verificacion');

const documentosMailController = new DocumentosMailController();

router.post('/documentosMailController/accion', autenticarMiddleware(['admin', 'subadmin']), documentosMailController.enviarCorreo);

  module.exports = router;