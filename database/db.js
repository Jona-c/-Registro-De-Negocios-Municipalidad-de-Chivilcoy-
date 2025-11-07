const mysql = require('mysql');

const conx = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'municipalidad'
});

module.exports = conx;