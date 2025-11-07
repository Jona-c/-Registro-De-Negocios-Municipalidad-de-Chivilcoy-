const express = require('express');
const router = express.Router();

const PasswordController = require('../controllers/cambiarPassword');
const passwordController = new PasswordController();

router.get('/recuperarCuenta', (req, res) => res.render('recuperacionCuenta/recuperarCuenta'));
router.get('/ponerCodigo', (req, res) => res.render('recuperacionCuenta/ponerCodigo'));
router.get('/cambiarPassword', (req, res) => res.render('recuperacionCuenta/cambiarPassword'));

router.post('/verificarEmail', passwordController.mandaMsj);
router.post('/verificarCodigo', passwordController.comparaCod);
router.post('/compara', passwordController.verifica);

module.exports = router;