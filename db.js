const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "peliculas",
});

connection.connect((err) => {
  if (err) {
    console.error("Error al conectar con MySQL:", err.message);
    process.exit(1);
  }
  console.log("Conectado a MySQL correctamente");
});

module.exports = connection;
