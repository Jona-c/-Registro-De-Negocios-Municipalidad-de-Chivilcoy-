const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

const authController = require('../controllers/login');
const autenticarMiddleware = require('../middleware/verificacion');

const DocumentosController = require('../controllers/documentos');
const documentosController = new DocumentosController();


router.get('/documentos/:id', autenticarMiddleware(['admin', 'subadmin']), documentosController.mostrarDocumentos);


router.post('/aprobado', autenticarMiddleware(['admin', 'subadmin']), documentosController.aceptar);

router.delete('/zonificacion/:id/eliminar', autenticarMiddleware(['admin', 'subadmin']), documentosController.eliminarDocumentoZ);
router.delete('/solicitudes/:id/eliminar', autenticarMiddleware(['admin', 'subadmin']), documentosController.eliminarDocumentoSolic);
router.delete('/segunrubro/:id/eliminar', autenticarMiddleware(['admin', 'subadmin']), documentosController.eliminarDocumentoSR);

module.exports = router;