const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Crear tarea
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

// Obtener todas las tareas
router.get("/", async (req, res) => {
    try {
        const filtro = {};

        if (req.query.estado)
            filtro.estado = req.query.estado;

        if (req.query.prioridad)
            filtro.prioridad = req.query.prioridad;

        if (req.query.usuarioAsignado)
            filtro.usuarioAsignado = req.query.usuarioAsignado;

        const tareas = await Task.find(filtro);

        res.json(tareas);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener tareas",
            error: error.message
        });

    }
});

// Obtener por ID
router.get("/:id", async (req, res) => {

    try {

        const tarea = await Task.findById(req.params.id);

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.json(tarea);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al buscar la tarea",
            error: error.message
        });

    }

});

// Actualizar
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

        res.json(tarea);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar",
            error: error.message
        });

    }

});

// Eliminar
router.delete("/:id", async (req, res) => {

    try {

        const tarea = await Task.findByIdAndDelete(req.params.id);

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.json({
            mensaje: "Tarea eliminada"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar",
            error: error.message
        });

    }

});

module.exports = router;