const express = require('express');
const routerZonificacion = express.Router();

const upload = require('../middleware/upload');
const autenticarMiddleware = require('../middleware/verificacion');

const ZonificacionController = require('../controllers/zonificacion');
const documentosController = require('../controllers/documentos');      //No se por que está esto
const zonificacionController = new ZonificacionController();

routerZonificacion.get('/zonificacion/:id', autenticarMiddleware(['solicitador']), zonificacionController.verFormulario);

routerZonificacion.post('/zonificacion', zonificacionController.enviarFormulario);
routerZonificacion.post('/zonificacion/paso/:paso', autenticarMiddleware(['solicitador']),
upload.fields([
    { name: 'copiaDNI', maxCount: 1 },
    { name: 'comprobantePropiedad', maxCount: 1 },
    { name: 'copiaEstatuto', maxCount: 1 },
    { name: 'constanciaAFIP', maxCount: 1 },
]), zonificacionController.guardarPaso);
//routerZonificacion.post('/zonificacion', zonificacionController.validarFormulario);

routerZonificacion.post('/documentos',autenticarMiddleware(['solicitador']),upload.fields([
        { name: 'copiaDNI', maxCount: 1 },
        { name: 'comprobantePropiedad', maxCount: 1 },
        { name: 'copiaEstatuto', maxCount: 1 },
        { name: 'constanciaAFIP', maxCount: 1 },
    ]),zonificacionController.guardarDocumentos 
);

module.exports = routerZonificacion;