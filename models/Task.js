const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    descripcion: {
        type: String
    },
    prioridad: {
        type: String,
        enum: ["Baja", "Media", "Alta"]
    },
    estado: {
        type: String,
        enum: ["Pendiente", "En progreso", "Completada"],
        default: "Pendiente"
    },
    usuarioAsignado: {
        type: String
    }
});

module.exports = mongoose.model("Task", taskSchema);