const express = require("express");
const peliculasRouter = require("./routes/peliculas");

const app = express();

app.use(express.json());

app.use("/peliculas", peliculasRouter);

app.listen(3000, () => {
  console.log("Tamo corriendo en el puerto 3000 (http://localhost:3000)");
});
