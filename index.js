const express = require("express");
const axios = require("axios");
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

// La URL, Endpoint de la lista completa de vuelos
const VUELOS_API_URL = "http://localhost:3001/vuelos";

// Endpoint para consulta de vuelos por destino
app.get("/disponibilidad/:destino", async (req, res) => {
  try {
    const destinoDeseado = req.params.destino.toLowerCase();
    console.log(`Buscando vuelos para el destino: ${destinoDeseado}`);

    // aca llamamos a la otra API y le pedimos todos los vuelos
    const respuesta = await axios.get(VUELOS_API_URL);
    const todosLosVuelos = respuesta.data;

    // aca filtramos los vuelos para encontrar la petición de la búsqueda
    const vuelosFiltrados = todosLosVuelos.filter(
      (vuelo) => vuelo.destino.toLowerCase() === destinoDeseado
    );

    // si no se encontraron vuelos, se envia un mensaje claro
    if (vuelosFiltrados.length === 0) {
      return res
        .status(404)
        .json({
          message: "No se encontraron vuelos para el destino solicitado.",
        });
    }

    // y si encontramos vuelos, los mostramos:
    return res.json(vuelosFiltrados);
  } catch (error) {
    console.error("Error al consultar la API de vuelos:", error.message);
    return res.status(500).json({ message: "Error interno del servidor." });
  }
});

// Levantamos el servicio principal de TAME
app.listen(port, () => {
  console.log(`API TAME escuchando en http://localhost:${port}`);
});


// Endpoint raíz de bienvenida (para probar q funciona)
app.get("/", (req, res) => {
  res.send("API de vuelos de Latam está funcionando!");
});
