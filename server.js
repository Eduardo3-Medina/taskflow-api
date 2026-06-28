require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const swaggerUI = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB conectado"))
.catch((err) => console.log(err));

// Rutas
const taskRoutes = require("./routes/taskRoutes");
app.use("/tasks", taskRoutes);
// Configuración Swagger
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "TaskFlow API",
            version: "1.0.0",
            description: "API para gestionar tareas colaborativas"
        }
    },
    apis: ["./routes/*.js"]
};

const specs = swaggerJsDoc(options);

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(specs));

// Iniciar servidor
if (require.main === module) {
    app.listen(process.env.PORT, () => {
        console.log(`🚀 Servidor ejecutándose en http://localhost:${process.env.PORT}`);
    });
}

module.exports = app;