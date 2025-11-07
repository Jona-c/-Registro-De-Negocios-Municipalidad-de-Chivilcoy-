const express = require("express");
const router = express.Router();

const registrarUsuario  = require("../controllers/registro");

router.get("/registrarse", (req, res) => {
    res.render("registro");
});

router.post("/validar", registrarUsuario);

module.exports = router;
