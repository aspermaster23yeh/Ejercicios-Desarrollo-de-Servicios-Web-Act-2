/*
  Nombre: Sergio Michael Robles Zambrano
  No. Control: 20400810
  Materia: Desarrollo de Servicios Web
  Ejercicio: API REST de tareas (To-Do List) con estadísticas
*/

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Arreglo de tareas en memoria
let tareas = [];

/*
  Estructura de una tarea:
  {
    id: número,
    titulo: string,
    completada: boolean,
    fecha: Date
  }
*/

// -------------------------
// CRUD DE TAREAS
// -------------------------

// Crear nueva tarea
app.post('/tareas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ error: "Título es requerido" });
  }

  const nuevaTarea = {
    id: Date.now(), // ID único usando timestamp
    titulo,
    completada: false,
    fecha: new Date()
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

// Obtener todas las tareas
app.get('/tareas', (req, res) => {
  res.json(tareas);
});

// Obtener tarea por ID
app.get('/tareas/:id', (req, res) => {
  const tarea = tareas.find(t => t.id == req.params.id);
  if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
  res.json(tarea);
});

// Actualizar tarea
app.put('/tareas/:id', (req, res) => {
  const { titulo, completada } = req.body;
  const tarea = tareas.find(t => t.id == req.params.id);
  if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });

  if (titulo !== undefined) tarea.titulo = titulo;
  if (completada !== undefined) tarea.completada = completada;

  res.json(tarea);
});

// Eliminar tarea
app.delete('/tareas/:id', (req, res) => {
  const index = tareas.findIndex(t => t.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Tarea no encontrada" });

  tareas.splice(index, 1);
  res.json({ mensaje: "Tarea eliminada correctamente" });
});

// -------------------------
// ESTADÍSTICAS
// -------------------------

app.get('/tareas/estadisticas/resumen', (req, res) => {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = total - completadas;

  // Tarea más reciente y más antigua
  const ordenadas = [...tareas].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
  const masAntigua = ordenadas[0];
  const masReciente = ordenadas[ordenadas.length - 1];

  res.json({
    total,
    completadas,
    pendientes,
    masAntigua: masAntigua || null,
    masReciente: masReciente || null
  });
});

// -------------------------
// SERVIDOR ARRANCANDO
// -------------------------
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
