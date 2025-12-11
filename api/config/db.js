const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'gestio_tasques_db'
});

connection.connect(error => {
  if (error) throw error;
  console.log("✅ Conectado a la Base de Datos");
});

module.exports = connection;