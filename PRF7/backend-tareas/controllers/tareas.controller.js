const tareasService = require('../services/tareas.service');

exports.createTarea = (req, res) => {
  try {
    const { nombreResponsable, descripcionTarea, correoElectronico, fechaPlazo } = req.body;

    // Validaciones
    const errors = {};
    if (!nombreResponsable || nombreResponsable.trim().length === 0) {
      errors.nombreResponsable = 'Nombre responsable es obligatorio';
    }
    if (!descripcionTarea || descripcionTarea.trim().length === 0) {
      errors.descripcionTarea = 'Descripción de tarea es obligatoria';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoElectronico || !emailRegex.test(correoElectronico)) {
      errors.correoElectronico = 'Correo electrónico inválido';
    }
    if (!fechaPlazo) {
      errors.fechaPlazo = 'Fecha de plazo es obligatoria';
    } else {
      const fechaPlazoDate = new Date(fechaPlazo);
      if (isNaN(fechaPlazoDate.getTime())) {
        errors.fechaPlazo = 'Fecha de plazo inválida';
      } else if (fechaPlazo < new Date().toISOString()) {
        errors.fechaPlazo = 'La fecha de plazo no puede ser anterior a hoy';
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    const tarea = tareasService.createTarea({
      nombreResponsable: nombreResponsable.trim(),
      descripcionTarea: descripcionTarea.trim(),
      correoElectronico,
      fechaPlazo
    });
    res.status(201).json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

exports.getTareas = (req, res) => {
  try {
    const tareas = tareasService.getTareas();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

exports.updateTarea = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { descripcionTarea, correoElectronico, ejecutada, fechaPlazo } = req.body;

    // Validaciones para campos editables
    const errors = {};
    if (descripcionTarea !== undefined && descripcionTarea.trim().length === 0) {
      errors.descripcionTarea = 'Descripción de tarea no puede estar vacía';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (correoElectronico !== undefined && !emailRegex.test(correoElectronico)) {
      errors.correoElectronico = 'Correo electrónico inválido';
    }
    if (fechaPlazo !== undefined) {
      const fechaPlazoDate = new Date(fechaPlazo);
      if (isNaN(fechaPlazoDate.getTime())) {
        errors.fechaPlazo = 'Fecha de plazo inválida';
      } else if (fechaPlazo < new Date().toISOString()) {
        errors.fechaPlazo = 'La fecha de plazo no puede ser anterior a hoy';
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    const tarea = tareasService.updateTarea(id, {
      descripcionTarea: descripcionTarea?.trim(),
      correoElectronico,
      ejecutada,
      fechaPlazo
    });
    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

exports.deleteTarea = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const tareaEliminada = tareasService.deleteTarea(id);
    if (tareaEliminada === null) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(tareaEliminada);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};