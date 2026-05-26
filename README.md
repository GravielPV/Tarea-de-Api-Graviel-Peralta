# Peliculas API

API REST para gestionar las películas que hemos visto, con persistencia de datos en MySQL.

## Tecnologías

- Node.js + Express
- MySQL2
- bcryptjs
- jsonwebtoken

## Configuración de la base de datos

1. Asegúrate de tener MySQL corriendo localmente.
2. Ejecuta el script `database.sql` para crear la base de datos y la tabla:
   ```bash
   mysql -u root -p < database.sql
   ```
3. Si es necesario, ajusta las credenciales en `db.js` (`host`, `user`, `password`).

## Estructura del proyecto

```
peliculas-api/
├── app1.js          # Entrada principal de la aplicación
├── db.js            # Conexión a MySQL
├── database.sql     # Script SQL para crear la BD y la tabla
├── models/
│   └── Pelicula.js  # Modelo con operaciones CRUD sobre MySQL
└── routes/
    └── peliculas.js # Rutas del API REST
```

## Instalación y uso

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Crea la base de datos ejecutando `database.sql` (ver sección anterior).
3. Inicia el servidor:
   ```bash
   npm start
   ```
4. La API estará disponible en [http://localhost:3000](http://localhost:3000)

## Endpoints

| Método | Ruta           | Descripción                   |
| ------ | -------------- | ----------------------------- |
| GET    | /peliculas     | Lista todas las películas     |
| GET    | /peliculas/:id | Obtiene una película por ID   |
| POST   | /peliculas     | Crea una nueva película       |
| PUT    | /peliculas/:id | Actualiza una película por ID |
| DELETE | /peliculas/:id | Elimina una película por ID   |

## Ejemplo de objeto película

```json
{
  "titulo": "Matrix",
  "director": "Lana Wachowski, Lilly Wachowski",
  "anio": 1999,
  "genero": "Ciencia ficción"
}
```
