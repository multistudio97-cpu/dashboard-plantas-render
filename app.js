const express = require("express");
const app = express();
const port = process.env.PORT || 3001;

const jugador = {
  nombre: "Jugador Demo",
  estado: "Activo",
  nivel: 7,
  puntaje: 1240,
  ganadas: 12,
  derrotas: 4,
  planta: {
    nombre: "Lunaria",
    especie: "Flor de energía",
    etapa: "Arbusto grande",
    salud: 86,
    agua: 72,
    luz: 91,
    estado: "Activa"
  },
  semillas: [
    { tipo: "Rosa solar", cantidad: 4 },
    { tipo: "Lirio lunar", cantidad: 2 },
    { tipo: "Cactus cristal", cantidad: 6 }
  ],
  inventario: [
    { item: "Agua especial", cantidad: 8, estado: "Activo" },
    { item: "Fertilizante", cantidad: 3, estado: "Activo" },
    { item: "Escudo vegetal", cantidad: 1, estado: "Inactivo" }
  ],
  historial: [
    { actividad: "Riego a tiempo", cambio: "+10" },
    { actividad: "Batalla ganada", cambio: "+25" },
    { actividad: "Falta de cuidado", cambio: "-8" },
    { actividad: "Cuidado continuo 7 días", cambio: "+40" }
  ]
};

app.get("/", (req, res) => {
  res.type("html").send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Dashboard de Plantas</title>
      <style>
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f4f8f3;
          color: #1f2937;
        }
        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 24px;
        }
        .header {
          background: linear-gradient(135deg, #14532d, #22c55e);
          color: white;
          padding: 24px;
          border-radius: 18px;
          margin-bottom: 20px;
        }
        .header h1 {
          margin: 0 0 8px 0;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
        }
        .card {
          background: white;
          border-radius: 16px;
          padding: 18px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }
        .card h2 {
          margin-top: 0;
          font-size: 18px;
          color: #166534;
        }
        .stat {
          font-size: 28px;
          font-weight: bold;
          margin: 8px 0;
        }
        ul {
          padding-left: 18px;
          margin: 8px 0 0;
        }
        li {
          margin-bottom: 8px;
        }
        .badge {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 999px;
          background: #dcfce7;
          color: #166534;
          font-weight: bold;
          margin-top: 8px;
        }
        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 16px;
        }
        @media (max-width: 768px) {
          .two-col {
            grid-template-columns: 1fr;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Panel del jugador: ${jugador.nombre}</h1>
          <p>Estado general: ${jugador.estado}</p>
          <span class="badge">Plataforma de prueba en Render</span>
        </div>

        <div class="grid">
          <div class="card">
            <h2>Nivel</h2>
            <div class="stat">${jugador.nivel}</div>
          </div>
          <div class="card">
            <h2>Puntaje</h2>
            <div class="stat">${jugador.puntaje}</div>
          </div>
          <div class="card">
            <h2>Batallas ganadas</h2>
            <div class="stat">${jugador.ganadas}</div>
          </div>
          <div class="card">
            <h2>Derrotas</h2>
            <div class="stat">${jugador.derrotas}</div>
          </div>
        </div>

        <div class="two-col">
          <div class="card">
            <h2>Planta activa</h2>
            <p><strong>Nombre:</strong> ${jugador.planta.nombre}</p>
            <p><strong>Especie:</strong> ${jugador.planta.especie}</p>
            <p><strong>Etapa:</strong> ${jugador.planta.etapa}</p>
            <p><strong>Estado:</strong> ${jugador.planta.estado}</p>
            <p><strong>Salud:</strong> ${jugador.planta.salud}%</p>
            <p><strong>Agua:</strong> ${jugador.planta.agua}%</p>
            <p><strong>Luz:</strong> ${jugador.planta.luz}%</p>
          </div>

          <div class="card">
            <h2>Semillas disponibles</h2>
            <ul>
              ${jugador.semillas.map(s => `<li>${s.tipo} - ${s.cantidad}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="two-col">
          <div class="card">
            <h2>Inventario</h2>
            <ul>
              ${jugador.inventario.map(i => `<li>${i.item} - Cantidad: ${i.cantidad} - Estado: ${i.estado}</li>`).join("")}
            </ul>
          </div>

          <div class="card">
            <h2>Historial de puntos</h2>
            <ul>
              ${jugador.historial.map(h => `<li>${h.actividad}: <strong>${h.cambio}</strong></li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

const server = app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;
