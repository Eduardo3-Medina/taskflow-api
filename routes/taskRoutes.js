const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Crear una tarea
router.post("/", async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al crear la tarea",
            error: error.message
        });
    }
});

// Obtener todas las tareas (con filtros opcionales)
router.get("/", async (req, res) => {
    try {
        const filtro = {};

        if (req.query.estado) {
            filtro.estado = req.query.estado;
        }

        if (req.query.prioridad) {
            filtro.prioridad = req.query.prioridad;
        }

        if (req.query.usuarioAsignado) {
            filtro.usuarioAsignado = req.query.usuarioAsignado;
        }

        const tareas = await Task.find(filtro);
        res.status(200).json(tareas);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener las tareas",
            error: error.message
        });
    }
});

// Obtener una tarea por ID
router.get("/:id", async (req, res) => {
    try {
        const tarea = await Task.findById(req.params.id);

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.status(200).json(tarea);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar la tarea",
            error: error.message
        });
    }
});

// Actualizar una tarea
router.put("/:id", async (req, res) => {
    try {
        const tarea = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.status(200).json(tarea);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar la tarea",
            error: error.message
        });
    }
});

// Eliminar una tarea
router.delete("/:id", async (req, res) => {
    try {
        const tarea = await Task.findByIdAndDelete(req.params.id);

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "Tarea eliminada correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar la tarea",
            error: error.message
        });
    }
});

module.exports = router;