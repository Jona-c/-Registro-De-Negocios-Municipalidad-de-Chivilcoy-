const express = require('express');
const router = express.Router();

const autenticarMiddleware = require('../middleware/verificacion');

const RechazarController = require('../controllers/rechazar.js');
const rechazarController = new RechazarController();

router.get('/enviarRechazo', autenticarMiddleware(['admin', 'subadmin']), (req, res) => {
    const { tabla, id } = req.query;
    res.render('enviarRechazo', { tabla, id });
})

router.get('/eliminarSolicitud/:id', autenticarMiddleware(['admin', 'subadmin']), rechazarController.mostrarParaBorrar);

router.post('/desaprobado', autenticarMiddleware(['admin', 'subadmin']), rechazarController.rechazar);
router.post('/enviarRechazo', autenticarMiddleware(['admin', 'subadmin']), rechazarController.mostrarContenido);
router.post('/cambiarContenido', autenticarMiddleware(['admin', 'subadmin']), rechazarController.eliminarContenido);

module.exports = router;
