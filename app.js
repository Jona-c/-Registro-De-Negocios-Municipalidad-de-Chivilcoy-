const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');

const app = express();
const port = 3000;

const rutasLogin = require('./routes/login');
const rutasCambiarPassword = require('./routes/cambiarPassword');
const rutasRegistro = require('./routes/registro');
const rutasUsuario = require('./routes/usuario');
const rutasZonificacion = require('./routes/zonificacion');
const rutasDocumentos = require('./routes/documentos');
const rutasDocAprobada = require('./routes/docAprobada');
const rutasSegunRubro = require('./routes/segunRubro');
const rutasRechazar = require('./routes/rechazar');
// Configuraciones básicas
app.use(bodyParser.urlencoded({
    extended: true,
}));
app.use(express.json());

app.use('/public', express.static('public'));
app.set('view engine', 'ejs');
app.use('/public', express.static(__dirname + '/public'));

// Configuración de sesiones
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true
}));

app.use('/', rutasLogin);
app.use('/', rutasCambiarPassword);
app.use('/', rutasRegistro);
app.use('/', rutasUsuario);
app.use('/' , rutasZonificacion);
app.use('/' , rutasDocumentos);
app.use('/' , rutasDocAprobada);
app.use('/', rutasSegunRubro);
app.use('/', rutasRechazar);

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});
