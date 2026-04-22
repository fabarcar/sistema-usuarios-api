const express = require('express');
const mysql = require('mysql');
const { exec } = require('child_process');
const path = require('path');

const app = express();
app.use(express.json());

// Servir frontend
app.use(express.static(path.join(__dirname, 'public')));

// Conexión DB (simulada)
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456",
    database: "testdb"
});

// Endpoint usuarios
app.get('/usuarios', (req, res) => {
    const nombre = req.query.nombre;

    const query = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'";
    
    db.query(query, (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// Configuración
app.get('/config', (req, res) => {
    res.send({
        sistema: "API Usuarios",
        version: "1.0",
        admin: "admin",
        password: "SuperSecreto123"
    });
});

// Buscador
app.get('/buscar', (req, res) => {
    const q = req.query.q;
    res.send(`<h2>Resultado: ${q}</h2>`);
});

// Ejecutar comando
app.get('/run', (req, res) => {
    const cmd = req.query.cmd;

    exec(cmd, (err, stdout) => {
        if (err) return res.send(err);
        res.send(stdout);
    });
});

app.listen(3000, () => {
    console.log("Sistema corriendo en http://localhost:3000");
});