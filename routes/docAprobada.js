const express = require('express');
const router = express.Router();


const upload = require('../middleware/upload');
const autenticarMiddleware = require('../middleware/verificacion');

const SolicitudesController = require('../controllers/docAprobada');
const solicitudesController = new SolicitudesController();


router.get('/docAprobada', autenticarMiddleware(['admin', 'subadmin']), solicitudesController.listarSolicitudes);
router.get('/solicitud/:id', autenticarMiddleware(['solicitador']), solicitudesController.mostrarSolicitud);


router.post('/solicitudes', upload.fields([
  { name: 'plano_electrico' },
    { name: 'plano_de_gas' },
    { name: 'plano_de_evacuacion' },
    { name: 'carga_de_matafuego' },
    { name: 'planoMunicipal' }
]), solicitudesController.guardarSolicitudes);

router.delete('/solicitudes/:id/eliminar', solicitudesController.eliminarSolicitudes);

module.exports = router;