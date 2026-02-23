const fs = require('fs');
const path = require('path');

// Ruta al archivo de datos
const dataPath = path.join(__dirname, '../data/tareas.json');

// Función para leer tareas del archivo
function readTareas() {
  if (!fs.existsSync(dataPath)) {
    // Si no existe, crearlo con array vacío
    fs.writeFileSync(dataPath, '[]');
    return [];
  }
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    throw new Error('Error reading tareas file');
  }
}

// Función para escribir tareas al archivo
function writeTareas(tareas) {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(tareas, null, 2));
  } catch (error) {
    throw new Error('Error writing tareas file');
  }
}

// Función auxiliar para obtener ISO con offset local
function getLocalISOString(date) {
  const offset = date.getTimezoneOffset(); // Offset en minutos (positivo para zonas detrás de UTC)
  const offsetHours = Math.floor(Math.abs(offset) / 60);
  const offsetMinutes = Math.abs(offset) % 60;
  const sign = offset >= 0 ? '-' : '+'; // Para UTC-3, offset=180, sign='-'
  const isoWithoutZ = new Date(date.getTime() - (offset * 60000)).toISOString().slice(0, -1);
  return isoWithoutZ + sign + ('00' + offsetHours).slice(-2) + ':' + ('00' + offsetMinutes).slice(-2);
}


// Crear nueva tarea
exports.createTarea = (tareaData) => {
  const tareas = readTareas();
  // Generar id autoincremental
  const maxId = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) : 0;
  const newTarea = {
    id: maxId + 1,
    ...tareaData,
    fechaCreacion: getLocalISOString(new Date()),
    ejecutada: false
  };
  tareas.push(newTarea);
  writeTareas(tareas);
  return newTarea;
};

// Obtener todas las tareas ordenadas por id descendente
exports.getTareas = () => {
  const tareas = readTareas();
  return tareas.sort((a, b) => b.id - a.id);
};

// Actualizar tarea
exports.updateTarea = (id, updateData) => {
  const tareas = readTareas();
  const index = tareas.findIndex(t => t.id === id);
  if (index === -1) return null;
  const tarea = tareas[index];
  // Solo actualizar campos editables
  if (updateData.descripcionTarea !== undefined) tarea.descripcionTarea = updateData.descripcionTarea;
  if (updateData.correoElectronico !== undefined) tarea.correoElectronico = updateData.correoElectronico;
  if (updateData.ejecutada !== undefined) tarea.ejecutada = updateData.ejecutada;
  if (updateData.fechaPlazo !== undefined) tarea.fechaPlazo = updateData.fechaPlazo;
  writeTareas(tareas);
  return tarea;
};

// Eliminar tarea
exports.deleteTarea = (id) => {
  const tareas = readTareas();
  const index = tareas.findIndex(t => t.id === id);
  if (index === -1) return null;
  const tareaEliminada = tareas[index];
  tareas.splice(index, 1);
  writeTareas(tareas);
  return tareaEliminada;
};