const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
const autenticarMiddleware = require('../middleware/verificacion');

const SolicitudesController = require('../controllers/segunRubro');
const solicitudesController = new SolicitudesController();

router.get('/segunRubro', autenticarMiddleware(['admin', 'subadmin']), solicitudesController.listarSolicitudes);
router.get('/documentacion/:id', autenticarMiddleware(['solicitador']), solicitudesController.mostrarSolicitud);

router.post('/documentaciones', upload.fields([
    { name: 'poliza', maxCount: 1 },
    { name: 'asistenciaMedica', maxCount: 1 },
    { name: 'documentacionTecnica', maxCount: 1 }
]), solicitudesController.guardarSolicitudes);

router.delete('/documentaciones/:id/eliminar', solicitudesController.eliminarSolicitudes);
module.exports = router;